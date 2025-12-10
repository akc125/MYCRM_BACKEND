const { sequelize } = require("../config/orm");
const { DataTypes } = require("sequelize");

const Role = sequelize.define("Role", {
  id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true,
    unique: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
},{
    tableName: "role",
  });

module.exports = Role;
