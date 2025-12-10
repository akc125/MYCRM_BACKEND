const { sequelize } = require("../config/orm");
const { DataTypes } = require("sequelize");
const Lead = require("./leads");
const User = require("./user");
const DealOwner = require("./daelOwner");

const Deal = sequelize.define(
  "Deal",
  {
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      autoIncrement: true,
      unique: true,
    },
    dealName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    stage: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    amount: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    closeDate: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    createdDate: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    priority: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    tableName: "deals",  
  }
);

// Associations
Deal.belongsTo(Lead, { foreignKey: "leadId", as: "lead" });
Lead.hasOne(Deal, { foreignKey: "leadId", as: "deal" });

Deal.belongsToMany(User, {
  through: DealOwner,
  as: "dealOwners",
  foreignKey: "dealId",
  otherKey: "userId",
});

User.belongsToMany(Deal, {
  through: DealOwner,
  as: "ownedDeals",
  foreignKey: "userId",
  otherKey: "dealId",
});

module.exports = Deal;
