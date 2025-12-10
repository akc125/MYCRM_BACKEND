const { sequelize } = require("../config/orm");
const { DataTypes } = require("sequelize");
const Role = require("./role");

const User = sequelize.define("User", {
  id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true,
    unique: true,
  },
  firstName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  lastName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: { isEmail: true },
  },
  phoneNumber: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  companyName: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  industryType: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  confirmPassword: {
    type: DataTypes.VIRTUAL,
    allowNull: true,
  },
  countryRegion: {
    type: DataTypes.STRING,
    allowNull: true,
  },

  resetPasswordToken: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  resetPasswordExpire: {
    type: DataTypes.DATE,
    allowNull: true,
  },
},{
    tableName: "user",
  });
User.belongsToMany(Role, {
  through: "userRoles",
  foreignKey: "userId",
  otherKey: "roleId",
});

Role.belongsToMany(User, {
  through: "userRoles",
  foreignKey: "roleId",
  otherKey: "userId",
});
module.exports = User;
