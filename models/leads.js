const { sequelize } = require("../config/orm");
const { DataTypes } = require("sequelize");
const User = require("./user");
const ContactOwner = require("./contactowner");

const Lead = sequelize.define(
  "Lead",
  {
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      autoIncrement: true,
      unique: true,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isEmail: true,
      },
    },
    firstName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    lastName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    phoneNumber: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    jobTitle: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    contactOwner: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    leadDate: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    leadStatus: {
      type: DataTypes.ENUM("New", "Contacted", "Qualified","Converted"),
      allowNull: true,
    },
  },
  {
    tableName: "leads",
  }
);

Lead.belongsToMany(User, {
  through: ContactOwner,
  as: "contactOwners",
  foreignKey: "leadId",
  otherKey: "userId",
});

User.belongsToMany(Lead, {
  through: ContactOwner,
  as: "OwnedLeads",
  foreignKey: "userId",
  otherKey: "leadId",
});

module.exports = Lead;
