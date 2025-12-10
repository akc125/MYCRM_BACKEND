const { Op } = require("sequelize");
const Email = require("../models/email");
const User = require("../models/user");
const Lead = require("../models/leads");
const Deal = require("../models/deals");

const createEmail = (emailData) => {
  return new Promise((resolve, reject) => {
    Email.create(emailData)
      .then((data) => resolve(data))
      .catch((error) => reject(error));
  });
};

const getAllEmails = async ({ search, module, leadId, dealId }) => {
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

  return await Email.findAndCountAll({
    where,
    include: includes,
    order: [["createdAt", "DESC"]],
  });
};




module.exports = {
  createEmail,
  getAllEmails,
};
