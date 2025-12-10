const { sequelize } = require("../config/orm");
const { DataTypes } = require("sequelize");
const User = require("./user");
const Lead = require("./leads");
const MeetingAttendee = require("./meetinAttendee");
const Deal = require("./deals");

const Meeting = sequelize.define(
  "Meeting",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    startDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    startTime: {
      type: DataTypes.TIME,
      allowNull: false,
    },
    endTime: {
      type: DataTypes.TIME,
      allowNull: false,
    },
    location: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    module: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    reminder: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    leadId: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    note: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    createdBy: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: "meeting",
  }
);

// ✅ Associations
User.hasMany(Meeting, { foreignKey: "createdBy", as: "createdMeetings" });
Meeting.belongsTo(User, { foreignKey: "createdBy", as: "creator" });

Meeting.belongsToMany(User, {
  through: MeetingAttendee,
  as: "attendees",
  foreignKey: "meetingId",
  otherKey: "userId",
});

User.belongsToMany(Meeting, {
  through: MeetingAttendee,
  as: "attendingMeetings",
  foreignKey: "userId",
  otherKey: "meetingId",
});

Lead.hasMany(Meeting, { foreignKey: "leadId" });
Meeting.belongsTo(Lead, { foreignKey: "leadId" });

Deal.hasMany(Meeting, { foreignKey: "dealId" });
Meeting.belongsTo(Deal, { foreignKey: "dealId" });

module.exports = Meeting;
