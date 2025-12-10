const { sequelize } = require("../config/orm");
const { DataTypes } = require("sequelize");
const Lead = require("./leads");
const Deal = require("./deals");

const ActivityLog = sequelize.define("ActivityLog", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    unique: true,
    allowNull: false,
  },
  module: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  isRead: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
  },
  message: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  
},  {
    tableName: "activityLog",   
  });

Lead.hasMany(ActivityLog, { foreignKey: "leadId", allowNull: true });
ActivityLog.belongsTo(Lead, { foreignKey: "leadId", allowNull: true });

Deal.hasMany(ActivityLog, { foreignKey: "dealId", allowNull: true });
ActivityLog.belongsTo(Deal, { foreignKey: "dealId", allowNull: true });

module.exports = ActivityLog;