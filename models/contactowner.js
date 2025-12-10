const { sequelize } = require("../config/orm");
const { DataTypes } = require("sequelize");

const ContactOwner = sequelize.define("Contactowner", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  leadId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
},{
    tableName: "contactowner",   
  });

module.exports = ContactOwner;
