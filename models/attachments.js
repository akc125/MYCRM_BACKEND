const { sequelize } = require("../config/orm");
const { DataTypes } = require("sequelize");
const User = require("./user"); 
const Email = require("./email");

const Attachment = sequelize.define("Attachment", {
  id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true,
    unique: true,
  },
  file_name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  file_url: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  module: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  recordId: {
    type: DataTypes.INTEGER, 
    allowNull: false,
  },
  uploadedBy: {
    type: DataTypes.INTEGER, 
    allowNull: false,
  },
},{
    tableName: "attachment",   
  });

Attachment.belongsTo(User, { foreignKey: "uploadedBy", as: "uploader" });
User.hasMany(Attachment, { foreignKey: "uploadedBy", as: "attachments" });

Email.hasMany(Attachment, { foreignKey: "emailId" });
Attachment.belongsTo(Email, { foreignKey: "emailId" });

module.exports = Attachment;
