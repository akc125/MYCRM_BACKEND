const Lead = require("../models/leads");
const User = require("../models/user");
const Deal = require("../models/deals");
const { Op } = require("sequelize");

// Create a new Lead
const createLead = async (leadData) => {
  const { contactOwner, ...data } = leadData;

  try {
    const lead = await Lead.create(data);

    if (contactOwner && contactOwner.length > 0) {
      await lead.setContactOwners(contactOwner);
    }

    const result = await Lead.findByPk(lead.id, {
      include: [
        {
          model: User,
          as: "contactOwners",
          attributes: ["id", "firstName"],
          through: { attributes: [] },
        },
      ],
    });

    return result;
  } catch (error) {
    throw error;
  }
};

const getAllLeads = async ({
  leadStatus,
  date,
  userId,
  search,
  page = 1,
  limit = 10,
}) => {
  const offset = (page - 1) * limit;
  const where = {};

  if (leadStatus) where.leadStatus = leadStatus;
  if (date) where.leadDate = date;
  if (userId) where["$contactOwners.id$"] = userId;

  if (search) {
    const pattern = `%${search}%`;
    where[Op.or] = [
      { firstName: { [Op.iLike]: pattern } },
      { lastName: { [Op.iLike]: pattern } },
      { phoneNumber: { [Op.iLike]: pattern } },
      { "$contactOwners.firstName$": { [Op.iLike]: pattern } },
      { "$contactOwners.lastName$": { [Op.iLike]: pattern } },
      { "$contactOwners.phoneNumber$": { [Op.iLike]: pattern } },
    ];
  }

  // Query leads with deals joined
  const result = await Lead.findAndCountAll({
    where,
    include: [
      {
        model: User,
        as: "contactOwners",
        attributes: ["id", "firstName", "lastName"],
        through: { attributes: [] },
        required: false,
      },
      {
        model: Deal,
        as: "deal", 
        attributes: ["id", "dealName", "stage", "amount", "closeDate"],
        required: false,
      },
    ],
    distinct: true,
    limit,
    offset,
    order: [["createdAt", "DESC"]],
    subQuery: false,
  });

  const leadsWithStatus = result.rows.map((lead) => {
    const leadJson = lead.toJSON();

    if (leadJson.deal && leadJson.deal) {
      leadJson.leadStatus = "Converted";
    }

    return leadJson;
  });

  return { count: result.count, rows: leadsWithStatus };
};


// Get a single lead by ID
const getLeadById = async (id) => {
  const lead = await Lead.findByPk(id, {
    include: [
      {
        model: User,
        as: "contactOwners",
        attributes: ["id", "firstName"],
        through: { attributes: [] },
      },
      {
        model: Deal,
        as: "deal", // ✅ use plural name (must match model)
        attributes: ["id", "dealName", "stage", "amount", "closeDate"],
        required: false,
      },
    ],
  });

  if (!lead) throw new Error("Lead not found");

  // ✅ Convert to plain object
  const leadJson = lead.toJSON();

  // ✅ Override leadStatus if there are any deals
  if (leadJson.deal) {
    leadJson.leadStatus = "Converted";
  }

  return leadJson;
};

// Update a lead
const updateLeadById = async (id, updatedData) => {
  const { contactOwner, ...leadData } = updatedData;

  // Find the lead first
  const lead = await Lead.findByPk(id);

  if (!lead) throw new Error("Lead not found");

  // Update lead fields
  await lead.update(leadData);

  // Update associated contactOwners if provided
  if (contactOwner && Array.isArray(contactOwner)) {
    await lead.setContactOwners(contactOwner);
  }

  // Fetch the updated lead with contactOwners included
  const updatedLead = await Lead.findByPk(id, {
    include: [
      {
        model: User,
        as: "contactOwners",
        attributes: ["id", "firstName", "lastName"],
        through: { attributes: [] },
      },
    ],
  });

  return updatedLead;
};

// Delete a lead
const deleteLeadById = async (id) => {
  const rowsDeleted = await Lead.destroy({ where: { id } });

  if (rowsDeleted === 0) throw new Error("Lead not found");
  return { message: "Lead deleted successfully" };
};

// Check if a lead already exists by email
const checkLeadExists = async (email) => {
  return await Lead.findOne({ where: { email } });
};

module.exports = {
  createLead,
  getAllLeads,
  getLeadById,
  updateLeadById,
  deleteLeadById,
  checkLeadExists,
};
