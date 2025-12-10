const Deal = require("../models/deals");
const Lead = require("../models/leads");
const User = require("../models/user");
const { Op } = require("sequelize");

const createDeal = async (dealData) => {
  const { dealOwners, ...data } = dealData;

  try {
    const deal = await Deal.create(data);
    if (dealOwners && dealOwners.length > 0) {
      await deal.setDealOwners(dealOwners);
    }
    const result = await Deal.findByPk(deal.id, {
      include: [
        {
          model: Lead,
          as: "lead",
          attributes: ["id", "firstName", "email"],
        },
        {
          model: User,
          as: "dealOwners",
          attributes: ["id", "firstName", "lastName"],
        },
      ],
    });
    return result;
  } catch (error) {
    throw error;
  }
};


const getAllDeals = async ({
  ownerFirstName,
  stage,
  createdDate,
  closeDate,
  leadId,
  search,
  userId, 
  page = 1,
  limit = 10,
}) => {
  const offset = (page - 1) * limit;
  const where = {};
  const include = [
    {
      model: Lead,
      as: "lead",
    },
    {
      model: User,
      as: "dealOwners",
      attributes: ["id", "firstName", "lastName"],
      through: { attributes: [] },
      required: false,
    },
  ];

  // 🎯 Filters
  if (stage) where.stage = stage;
  if (createdDate) where.createdDate = createdDate;
  if (closeDate) where.closeDate = closeDate;
  if (leadId) where.leadId = leadId;


  if (userId) {
    where["$dealOwners.id$"] = userId;
  }


  if (search) {
    where[Op.or] = [
      { "$dealOwners.firstName$": { [Op.iLike]: `%${search}%` } },
      { "$dealOwners.lastName$": { [Op.iLike]: `%${search}%` } },
      { "$lead.firstName$": { [Op.iLike]: `%${search}%` } },
      { "$lead.lastName$": { [Op.iLike]: `%${search}%` } },
      { "$lead.email$": { [Op.iLike]: `%${search}%` } },
    ];
  }


  const result = await Deal.findAndCountAll({
    where,
    include,
    distinct: true,
    limit,
    offset,
    order: [["createdAt", "DESC"]],
    subQuery: false,
  });

  return result;
};


const getDealById = async (id) => {
  const deal = await Deal.findByPk(id, {
    include: [
      {
        model: Lead,
        as: "lead",
      },
      {
        model: User,
        as: "dealOwners",
        attributes: ["id", "firstName", "lastName"],
        through: { attributes: [] },
      },
    ],
  });
  if (!deal) throw new Error("Deal not found");
  return deal;
};

const updateDealById = async (id, data) => {
  const deal = await Deal.findByPk(id);
  if (!deal) throw new Error("Deal not found");
  await deal.update(data);
  const updated = await getDealById(id);
  return updated;
};

const deleteDealById = async (id) => {
  const rowsDeleted = await Deal.destroy({ where: { id } });
  if (rowsDeleted === 0) throw new Error("Deal not found");
  return { message: "Deal deleted successfully" };
};

module.exports = {
  createDeal,
  getAllDeals,
  getDealById,
  updateDealById,
  deleteDealById,
};
