const {
  createLead,
  getAllLeads,
  getLeadById,
  updateLeadById,
  deleteLeadById,
  checkLeadExists,
} = require("../repositories/leads");

const { createActivityLog } = require("../repositories/activitiLog");
const ErrorResponse = require("../utils/errorResponse");
const asyncHandler = require("../middleWares/asyncHandler");

// 📌 Get All Leads with optional filters
const getLeads = asyncHandler(async (req, res) => {
  const { date, leadStatus, userId, search, page, limit } = req.query;

  const data = await getAllLeads({
    date: date || undefined,
    leadStatus: leadStatus || undefined,
    search: search || undefined,
    userId: userId || undefined,
    page: page ? parseInt(page) : 1,
    limit: limit ? parseInt(limit) : 10,
  });

  res.status(200).json({
    data: data.rows,
    pagination: {
      total: data.count,
      page: page ? parseInt(page) : 1,
      limit: limit ? parseInt(limit) : 10,
      totalPages: Math.ceil(data.count / (limit ? parseInt(limit) : 10)),
    },
  });
});

// 📌 Get Single Lead by ID
const getSingleLead = asyncHandler(async (req, res, next) => {
  const { id } = req.params;

  const lead = await getLeadById(id);

  if (!lead) {
    return next(new ErrorResponse("Lead not found", 404));
  }

  res.status(200).json({ data: lead });
});

// 📌 Create New Lead
const createNewLead = asyncHandler(async (req, res, next) => {
  const {
    email,
    firstName,
    lastName,
    phoneNumber,
    jobTitle,
    contactOwner,
    leadDate,
    leadStatus,
  } = req.body;

  const exist = await checkLeadExists(email);
  if (exist) {
    return next(
      new ErrorResponse(`Lead with email ${email} already exists`, 400)
    );
  }

  const data = await createLead({
    email,
    firstName,
    lastName,
    phoneNumber,
    jobTitle,
    leadDate,
    contactOwner,
    leadStatus,
  });

  await createActivityLog({
    module: "LEAD",
    message: `Lead created: ${firstName} ${lastName}`,
    isRead: false,
  });

  res.status(201).json({ message: "Lead created successfully", data });
});

const updateLead = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const updatedData = req.body;

  const result = await updateLeadById(id, updatedData);

  await createActivityLog({
    module: "LEAD",
    message: `Lead updated ( ${updatedData})`,
    isRead: false,
  });

  res.status(200).json({ message: "Lead updated successfully", result });
});

const deleteLead = asyncHandler(async (req, res, next) => {
  const { id } = req.params;

  await deleteLeadById(id);

  await createActivityLog({
    module: "LEAD",
    message: `Lead deleted (ID: ${id})`,
    isRead: false,
    leadId: parseInt(id),
  });

  res.status(200).json({ message: "Lead deleted successfully" });
});

module.exports = {
  getLeads,
  getSingleLead,
  createNewLead,
  updateLead,
  deleteLead,
};
