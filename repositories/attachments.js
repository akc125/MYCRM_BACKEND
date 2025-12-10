const { Op } = require("sequelize");
const Attachment = require("../models/attachments");
const User = require("../models/user");
const Lead = require("../models/leads");
const Deal = require("../models/deals");

const createAttachment = (attachmentData) => {
  return new Promise((resolve, reject) => {
    Attachment.create(attachmentData)
      .then((data) => resolve(data))
      .catch((error) => reject(error));
  });
};

const getAllAttachments = async ({ module, recordId, search }) => {
  const where = {};
  const includes = [];

  if (module) {
    where.module = module;
  }

  if (recordId) {
    where.recordId = recordId;
  }

  if (search) {
    where.file_name = { [Op.iLike]: `%${search}%` };
  }

  includes.push({
    model: User,
    as: "uploader",
    required: false,
  });

  return await Attachment.findAll({
    where,
    include: includes,
    order: [["createdAt", "DESC"]],
  });
};

const getAttachmentById = (id) => {
  return new Promise((resolve, reject) => {
    Attachment.findByPk(id)
      .then((data) => resolve(data))
      .catch((error) => reject(error));
  });
};

const deleteAttachment = (id) => {
  return new Promise((resolve, reject) => {
    Attachment.destroy({ where: { id } })
      .then((deleted) => resolve(deleted > 0))
      .catch((error) => reject(error));
  });
};

module.exports = {
  createAttachment,
  getAllAttachments,
  getAttachmentById,
  deleteAttachment,
};
