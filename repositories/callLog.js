const { Op } = require("sequelize");
const CallLog = require("../models/callLog");
const User = require("../models/user");
const Lead = require("../models/leads");
const Deal = require("../models/deals");

const createCallLog = (callData) => {
  return new Promise((resolve, reject) => {
    CallLog.create(callData)
      .then((data) => resolve(data))
      .catch((error) => reject(error));
  });
};

const getAllCallLogs = async ({ search, module, leadId, dealId }) => {
  const where = {};
  const includes = [];

  if (search) {
    includes.push({
      model: User,
      where: {
        [Op.or]: [
          { firstName: { [Op.iLike]: `%${search}%` } },
          { email: { [Op.iLike]: `%${search}%` } },
          { phoneNumber: { [Op.iLike]: `%${search}%` } },
        ],
      },
      required: true,
    });
  } else {
    includes.push({
      model: User,
      required: false,
    });
  }

  if (module) {
    where.module = module;
  }

  if (leadId) {
    includes.push({
      model: Lead,
      where: { id: leadId },
      required: true,
    });
  } else {
    includes.push({
      model: Lead,
      required: false,
    });
  }

  if (dealId) {
    includes.push({
      model: Deal,
      where: { id: dealId },
      required: true,
      include: [{ model: Lead, as: "lead" }],
    });
  } else {
    includes.push({
      model: Deal,
      required: false,
      include: [{ model: Lead, as: "lead" }],
    });
  }

  return await CallLog.findAndCountAll({
    where,
    include: includes,
    order: [["createdAt", "DESC"]],
  });
};

const updateCallLog = async (id, updatedData) => {
  try {
    const callLog = await CallLog.findByPk(id);
    if (!callLog) {
      throw new Error("Call log not found");
    }

    await callLog.update(updatedData);
    return callLog;
  } catch (error) {
    throw error;
  }
};

module.exports = {
  createCallLog,
  getAllCallLogs,
  updateCallLog, // 👈 added export
};
