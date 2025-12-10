const { Op } = require("sequelize");
const Task = require("../models/task");
const User = require("../models/user");
const Lead = require("../models/leads");
const Deal = require("../models/deals");

const createTask = (taskData) => {
  return new Promise((resolve, reject) => {
    Task.create(taskData)
      .then((data) => resolve(data))
      .catch((error) => reject(error));
  });
};

const getAllTasks = async ({ search, module, leadId, dealId }) => {
  const where = {};
  const assigneeWhere = {};
  const leadWhere = {};
  const dealWhere = {};

  const hasSearch = Boolean(search);

  if (hasSearch) {
    assigneeWhere[Op.or] = [
      { firstName: { [Op.iLike]: `%${search}%` } },
      { email: { [Op.iLike]: `%${search}%` } },
    ];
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
  return Task.findAndCountAll({
    where,
    include: [
      {
        model: User,
        as: "creator",
        required: false,
        attributes: ["id", "firstName", "email"],
      },
      {
        model: User,
        as: "assignee",
        where: hasSearch ? assigneeWhere : undefined,
        required: hasSearch,
        attributes: ["id", "firstName", "email"],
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
    order: [["createdAt", "DESC"]],
  });
};

const updateTask = async (id, updatedData) => {
  try {
    const task = await Task.findByPk(id);
    if (!task) {
      throw new Error("Task not found");
    }

    await task.update(updatedData);
    return task;
  } catch (error) {
    throw error;
  }
};

module.exports = {
  createTask,
  getAllTasks,
  updateTask,
};
