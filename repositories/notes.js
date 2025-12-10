const { Op, fn, col } = require("sequelize");
const Note = require("../models/notes");
const User = require("../models/user");
const Lead = require("../models/leads");
const Deal = require("../models/deals");

const createNote = (notData) => {
  return new Promise((resolve, reject) => {
    Note.create(notData)
      .then((data) => resolve(data))
      .catch((error) => reject(error));
  });
};


const getAllNote = async ({ search, module, leadId, dealId }) => {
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
      required: true, // only when searching
    });
  } else {
    includes.push({
      model: User,
      required: false,
    });
  }

  if (module) where.module = module;
  if (leadId)
    includes.push({
      model: Lead,
      where: { id: leadId },
      required: true,
    });
  else
    includes.push({
      model: Lead,
      required: false,
    });

  if (dealId)
    includes.push({
      model: Deal,
      where: { id: dealId },
      required: true,
    });
  else
    includes.push({
      model: Deal,
      required: false,
           include: [{ model: Lead, as: "lead" }],
    });

  return await Note.findAndCountAll({
    where,
    include: includes,
    order: [["createdAt", "DESC"]],
  });
};


module.exports = {
  createNote,
  getAllNote,
};
