const { sequelize } = require("../config/orm");
const { DataTypes } = require("sequelize");
const User = require("./user");
const Lead = require("./leads");
const Deal = require("./deals");

const Email = sequelize.define("Email", {
  id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true,
    unique: true,
  },
  subject: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  body: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  module: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  file: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  recipients: {
    type: DataTypes.JSON,
    allowNull: false,
    defaultValue: [],
  },
  cc: {
    type: DataTypes.JSON,
    allowNull: true,
    defaultValue: [],
  },
  bcc: {
    type: DataTypes.JSON,
    allowNull: true,
    defaultValue: [],
  },
},{
    tableName: "email",
  });

// Associations
User.hasMany(Email, { foreignKey: "userId" });
Email.belongsTo(User, { foreignKey: "userId" });

Lead.hasMany(Email, { foreignKey: "leadId" });
Email.belongsTo(Lead, { foreignKey: "leadId" });

Deal.hasMany(Email, { foreignKey: "dealId" });
Email.belongsTo(Deal, { foreignKey: "dealId" });

module.exports = Email;
