const { sequelize } = require("../config/orm");
const { DataTypes } = require("sequelize");
const User = require("./user");
const Lead = require("./leads");
const Deal = require("./deals");

const Task = sequelize.define("Task", {
  id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true,
    unique: true,
  },
  taskName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  date: {
    type: DataTypes.DATEONLY,
    allowNull: true,
  },
  time: {
    type: DataTypes.TIME,
    allowNull: true,
  },
  taskType: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  priority: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  module: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  compleated: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
  },
  note: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
},{
    tableName: "task",
     
  });

User.hasMany(Task, { foreignKey: "userId" });
Task.belongsTo(User, { foreignKey: "userId", as: "creator" });

User.hasMany(Task, { foreignKey: "assignedTo" });
Task.belongsTo(User, { foreignKey: "assignedTo", as: "assignee" });

Lead.hasMany(Task, { foreignKey: "leadId" });
Task.belongsTo(Lead, { foreignKey: "leadId" });

Deal.hasMany(Task, { foreignKey: "dealId" });
Task.belongsTo(Deal, { foreignKey: "dealId" });

module.exports = Task;
