const { sequelize } = require("../config/orm");
const { DataTypes } = require("sequelize");

const DealOwner = sequelize.define("Dealowner", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  dealId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
},{
    tableName: "dealowner",   
  });

module.exports = DealOwner;
