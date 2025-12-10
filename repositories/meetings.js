const { Op, fn, col } = require("sequelize");
const User = require("../models/user");
const Lead = require("../models/leads");
const Meeting = require("../models/meeting");
const Deal = require("../models/deals");

const createMeeting = (meetingData) => {
  const { attendees, ...data } = meetingData;

  return new Promise(async (resolve, reject) => {
    try {
      const meeting = await Meeting.create(data);

      if (attendees && attendees.length > 0) {
        await meeting.setAttendees(attendees);
      }

      const result = await Meeting.findByPk(meeting.id, {
        include: [
          { model: User, as: "creator", attributes: ["id", "firstName"] },
          {
            model: User,
            as: "attendees",
            attributes: ["id", "firstName"],
            through: { attributes: [] },
          },
          { model: Lead, attributes: ["id", "firstName"] },
        ],
      });

      resolve(result);
    } catch (error) {
      reject(error);
    }
  });
};

const getAllMeetings = async ({ search, module, leadId, dealId }) => {
  const where = {};
  const creatorWhere = {};
  const leadWhere = {};
  const dealWhere = {};

  if (search) {
    creatorWhere.firstName = { [Op.iLike]: `%${search}%` };
  }
  if (module) {
    where.module = module;
  }
  if (leadId) {
    leadWhere.id = leadId;
  }
  if (dealId) {
    dealWhere.id = dealId;
  }
  return Meeting.findAndCountAll({
    where,
    include: [
      {
        model: User,
        as: "creator",
        where: creatorWhere,
      },
      {
        model: User,
        as: "attendees",
        attributes: ["id", "firstName", "lastName", "email"],
        through: { attributes: [] },
      },
      {
        model: Lead,
        where: leadWhere,
        required: Object.keys(leadWhere).length > 0,
      },
      {
        model: Deal,
        where: dealWhere,
        required: Object.keys(dealWhere).length > 0,
        include: [{ model: Lead, as: "lead" }],
      },
    ],
    order: [
      ["startDate", "DESC"],
      ["startTime", "DESC"],
    ],
  });
};

const updateMeeting = async (id, updatedData) => {
  try {
    const { attendees, ...data } = updatedData;
    const meeting = await Meeting.findByPk(id);
    if (!meeting) throw new Error("Meeting not found");

    await meeting.update(data);

    if (attendees) {
      await meeting.setAttendees(attendees);
    }

    return Meeting.findByPk(id, {
      include: [
        { model: User, as: "creator", attributes: ["id", "firstName"] },
        {
          model: User,
          as: "attendees",
          attributes: ["id", "firstName"],
          through: { attributes: [] },
        },
        { model: Lead, attributes: ["id", "firstName"] },
      ],
    });
  } catch (error) {
    throw error;
  }
};

module.exports = {
  createMeeting,
  getAllMeetings,
  updateMeeting,
};
