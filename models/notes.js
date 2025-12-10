const { sequelize } = require("../config/orm");
const { DataTypes } = require("sequelize");
const User = require("./user");
const Lead = require("./leads");
const Deal = require("./deals");

const Note = sequelize.define("Note", {
  id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true,
    unique: true,
  },
  content: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  module: {
    type: DataTypes.STRING,
    allowNull: false,
  },
},{
    tableName: "note",
  });

User.hasMany(Note, { foreignKey: "userId" });
Note.belongsTo(User, { foreignKey: "userId" });

Lead.hasMany(Note, { foreignKey: "leadId" });
Note.belongsTo(Lead, { foreignKey: "leadId" });

Deal.hasMany(Note, { foreignKey: "dealId" });
Note.belongsTo(Deal, { foreignKey: "dealId" });

module.exports = Note;
