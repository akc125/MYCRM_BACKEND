const { Op } = require("sequelize");
const Lead = require("../models/leads");
const Deal = require("../models/deals");
const ActivityLog = require("../models/activityLog");

const createActivityLog = (logData) => {
  return new Promise((resolve, reject) => {
    ActivityLog.create(logData)
      .then((data) => resolve(data))
      .catch((error) => reject(error));
  });
};

const getAllActivityLogs = async ({ module, leadId, dealId, isRead }) => {
  const where = {};

  if (module) where.module = module;
  if (leadId) where.leadId = leadId;
  if (dealId) where.dealId = dealId;
  if (typeof isRead !== "undefined") where.isRead = isRead;

  return ActivityLog.findAndCountAll({
    where,
    include: [
      {
        model: Lead,
        required: !!leadId,
      },
      {
        model: Deal,
        required: !!dealId,
      },
    ],
    order: [["createdAt", "DESC"]],
  });
};

const updateActivityLog = async (id, updatedData) => {
  try {
    const log = await ActivityLog.findByPk(id);
    if (!log) throw new Error("Activity log not found");

    await log.update(updatedData);
    return log;
  } catch (err) {
    throw err;
  }
};

module.exports = {
  createActivityLog,
  getAllActivityLogs,
  updateActivityLog,
};
