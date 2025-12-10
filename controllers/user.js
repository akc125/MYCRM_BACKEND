// controllers/userController.js
const asyncHandler = require("../middleWares/asyncHandler");
const {
  registUser,
  getUser,
  checkFileEXisting,
  setResetPasswordToken,
  resetUserPassword,
  deleteUser
} = require("../repositories/user");
const ErrorResponse = require("../utils/errorResponse");
const { comparePassword } = require("../utils/passwordHelper");
const { createJwtWebToken } = require("../utils/jwtHelper");
const nodemailer = require("nodemailer");
const  transporter  = require("../utils/emailSender");

// === Get All Users ===
const getUsers = asyncHandler(async (req, res) => {
  const { userId } = req.query;
  const data = await getUser({ userId: userId || undefined });
  res.status(200).json({ data });
});

// === Register New User ===
const registerUsers = asyncHandler(async (req, res, next) => {
  const {
    firstName,
    lastName,
    email,
    phoneNumber,
    companyName,
    industryType,
    password,
    confirmPassword,
    countryRegion,
    roles = [],
  } = req.body;

  // Check email existence (not firstName!)
  const exist = await checkFileEXisting(email);
  if (exist) {
    return next(new ErrorResponse(`The email ${email} is already taken`, 400));
  }

  await registUser(
    firstName,
    lastName,
    email,
    phoneNumber,
    companyName,
    industryType,
    password,
    confirmPassword,
    countryRegion,
    roles
  );
  res.status(200).json({ message: "User registered successfully" });
});

const deleteUserById = asyncHandler(async (req, res, next) => {
  const { id } = req.params;

  if (!id) {
    return next(new ErrorResponse("User ID is required", 400));
  }

  const result = await deleteUser(id);
  res.status(200).json({
    success: true,
    message: result.message,
    data: { deletedUserId: result.deletedUserId }
  });
});

const Login = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body;
  const exist = await checkFileEXisting(email);

  if (!exist) {
    return next(new ErrorResponse("Invalid credentials", 400));
  }

  const user = exist.dataValues;
  const valid = comparePassword(password, user.password);

  if (!valid) {
    return next(new ErrorResponse("Incorrect password", 400));
  }
  const token = createJwtWebToken(user.id);
  res.status(200).json({
    message: "Logged in successfully",
    user: {
      name: user.firstName,
      email:user.email,
      phoneNumber:user.phoneNumber,
      token,
      userId: user.id,
      role: user.Roles.map((u) => u.name),
    },
  });
});

// === Forgot Password ===
const forgotPassword = asyncHandler(async (req, res, next) => {
  const { email } = req.body;

  const resetToken = await setResetPasswordToken(email);
  if (!resetToken) {
    return next(new ErrorResponse("No user found with that email", 404));
  }

  // Create reset link for frontend
  const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;

  // Send email


  await transporter.sendMail({
    to: email,
    subject: "Password Reset Request",
    text: `You requested a password reset. Click this link to reset your password: ${resetUrl}`,
  });

  res.status(200).json({ message: "Password reset email sent" });
});

// === Reset Password ===
const resetPassword = asyncHandler(async (req, res, next) => {
  const { token } = req.params;
  const { password } = req.body;

  const user = await resetUserPassword(token, password);
  if (!user) {
    return next(new ErrorResponse("Invalid or expired token", 400));
  }

  res.status(200).json({ message: "Password reset successful" });
});

module.exports = {
  registerUsers,
  getUsers,
  Login,
  forgotPassword,
  resetPassword,
  deleteUserById
};
