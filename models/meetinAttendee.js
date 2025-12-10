const { sequelize } = require("../config/orm");
const { DataTypes } = require("sequelize");

const MeetingAttendee = sequelize.define("MeetingAttendee", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  meetingId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
},{
    tableName: "meetingAttendee",
  });

module.exports = MeetingAttendee;
