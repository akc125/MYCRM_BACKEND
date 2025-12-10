const crypto = require("crypto");
const { Op } = require("sequelize");
const User = require("../models/user");
const Role = require("../models/role");
const { hashPassword } = require("../utils/passwordHelper");
const Lead = require("../models/leads");
const Deal = require("../models/deals");

// === Get All Users (including roles) ===
const getUser = () => {
  return new Promise((resolve, reject) => {
    User.findAll({
      include: [
        {
          model: Role,
          attributes: ["id", "name"],
          through: { attributes: [] }, 
        },
        {
          model: Lead,
          as: "OwnedLeads",
          through: { attributes: [] },
        },
        {
          model: Deal,
          as: "ownedDeals",
          through: { attributes: [] },
        },
      ],
    })
      .then((data) => resolve(data))
      .catch((error) => reject(error));
  });
};

// === Register User (with multiple roles) ===
const registUser = (
  firstName,
  lastName,
  email,
  phoneNumber,
  companyName,
  industryType,
  userPassword,
  confirmPassword,
  countryRegion,
  roles = [] 
) => {
  return new Promise(async (resolve, reject) => {
    try {
      if (userPassword !== confirmPassword) {
        return reject(new Error("Passwords do not match"));
      }

      const password = hashPassword(userPassword);

      const user = await User.create({
        firstName,
        lastName,
        email,
        phoneNumber,
        companyName,
        industryType,
        password,
        countryRegion,
      });

      // Assign multiple roles if provided
      if (Array.isArray(roles) && roles.length > 0) {
        const roleRecords = await Role.findAll({
          where: { id: roles },
        });
        await user.setRoles(roles);
      }

      resolve(user);
    } catch (error) {
      reject(error);
    }
  });
};

// === Check If User Exists By Email ===
const checkFileEXisting = (email) => {
  return new Promise((resolve, reject) => {
    User.findOne({
      where: { email },
      include: [
        {
          model: Role,
          attributes: ["id", "name"],
          through: { attributes: [] }, // hide join table columns
        },
      ],
    })
      .then((data) => resolve(data))
      .catch((error) => reject(error));
  });
};

// === Generate and Save Reset Token ===
const setResetPasswordToken = async (email) => {
  const user = await User.findOne({ where: { email } });
  if (!user) return null;

  // Generate reset token
  const resetToken = crypto.randomBytes(32).toString("hex");

  // Hash it before storing in DB
  const hashedToken = crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex");

  user.resetPasswordToken = hashedToken;
  user.resetPasswordExpire = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes
  await user.save();

  // Return the plain token (to send via email)
  return resetToken;
};

// === Reset User Password ===
const resetUserPassword = async (token, newPassword) => {
  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

  const user = await User.findOne({
    where: {
      resetPasswordToken: hashedToken,
      resetPasswordExpire: { [Op.gt]: new Date() }, // valid token
    },
  });

  if (!user) return null;

  // Update new password
  user.password = hashPassword(newPassword);
  user.resetPasswordToken = null;
  user.resetPasswordExpire = null;
  await user.save();

  return user;
};

// === Update User Roles (optional) ===
const updateUserRoles = async (userId, roleIds = []) => {
  const user = await User.findByPk(userId);
  if (!user) return null;

  const roles = await Role.findAll({
    where: { id: roleIds },
  });

  await user.setRoles(roles); // replaces existing roles
  return user;
};

const deleteUser = (userId) => {
  return new Promise(async (resolve, reject) => {
    try {
      const user = await User.findByPk(userId);
      
      if (!user) {
        return reject(new Error("User not found"));
      }

      // Remove user roles associations first (if using many-to-many)
      await user.setRoles([]);
      
      // Remove user from leads and deals associations
      await user.setOwnedLeads([]);
      await user.setOwnedDeals([]);

      // Delete the user
      await user.destroy();

      resolve({ message: "User deleted successfully", deletedUserId: userId });
    } catch (error) {
      reject(error);
    }
  });
};
module.exports = {
  registUser,
  deleteUser,
  getUser,
  checkFileEXisting,
  setResetPasswordToken,
  resetUserPassword,
  updateUserRoles,
};
