const { sequelize } = require("../config/orm");
const { DataTypes } = require("sequelize");
const User = require("./user");
const Lead = require("./leads");
const Deal = require("./deals");

const CallLog = sequelize.define("CallLog", {
  id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true,
    unique: true,
  },
  connected: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: false,
  },
  callOutcome: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  module: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  time: {
    type: DataTypes.TIME,
    allowNull: false,
  },
  note: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  duration: {
    type: DataTypes.STRING,
    allowNull: true,
  },
},{
    tableName: "callLog",   
  });

// Associations
User.hasMany(CallLog, { foreignKey: "userId" });
CallLog.belongsTo(User, { foreignKey: "userId" });

Lead.hasMany(CallLog, { foreignKey: "leadId", allowNull: true });
CallLog.belongsTo(Lead, { foreignKey: "leadId", allowNull: true });

Deal.hasMany(CallLog, { foreignKey: "dealId", allowNull: true });
CallLog.belongsTo(Deal, { foreignKey: "dealId", allowNull: true });

module.exports = CallLog;
