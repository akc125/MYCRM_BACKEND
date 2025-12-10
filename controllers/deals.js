const asyncHandler = require("../middleWares/asyncHandler");
const { createActivityLog } = require("../repositories/activitiLog");
const {
  createDeal,
  getAllDeals,
  getDealById,
  updateDealById,
  deleteDealById,
} = require("../repositories/deals");
const ErrorResponse = require("../utils/errorResponse");
const generateDealUpdateMessage = require("../utils/generateUpdateMessage");

const getDeals = asyncHandler(async (req, res, next) => {
  const {
    ownerFirstName,
    stage,
    createdDate,
    leadId,
    closeDate,
    search,
    page,
    userId,
    limit,
  } = req.query;

  const data = await getAllDeals({
    ownerFirstName: ownerFirstName || undefined,
    stage: stage || undefined,
    createdDate: createdDate || undefined,
    closeDate: closeDate || undefined,
    leadId: leadId || undefined,
    userId: userId || undefined,
    search: search || undefined,
    page: page ? parseInt(page, 10) : 1,
    limit: limit ? parseInt(limit, 10) : 10,
  });

  res.status(200).json({
    data: data.rows,
    pagination: {
      total: data.count,
      page: page ? parseInt(page, 10) : 1,
      limit: limit ? parseInt(limit, 10) : 10,
      totalPages: Math.ceil(data.count / (limit ? parseInt(limit, 10) : 10)),
    },
  });
});

const getSingleDeal = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const deal = await getDealById(id);
  if (!deal) {
    return next(new ErrorResponse("Deal not found", 404));
  }
  res.status(200).json({ data: deal });
});

const createNewDeal = asyncHandler(async (req, res, next) => {
  const {
    dealName,
    stage,
    amount,
    dealOwners,
    leadId,
    createdDate,
    closeDate,
    priority,
  } = req.body;

  const data = await createDeal({
    dealName,
    stage,
    amount,
    dealOwners,
    createdDate,
    leadId: Number(leadId),
    closeDate,
    priority,
  });
  await createActivityLog({
    module: "DEAL",
    message: `Deal created (ID: ${dealName})`,
    isRead: false,
  });
  res.status(201).json({ message: "Deal created successfully", data });
});

const updateDeal = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const updatedData = req.body;

  // 1️⃣ Get the old deal (as a plain object)
  const oldDealInstance = await getDealById(id);
  if (!oldDealInstance) {
    return next(new ErrorResponse("Deal not found", 404));
  }
  const oldDeal = oldDealInstance.toJSON ? oldDealInstance.toJSON() : oldDealInstance;

  // 2️⃣ Update the deal
  const updatedDealInstance = await updateDealById(id, updatedData);
  const updatedDeal = updatedDealInstance.toJSON ? updatedDealInstance.toJSON() : updatedDealInstance;

  // 3️⃣ Generate change message
  const logMessage = generateDealUpdateMessage(oldDeal, updatedDeal);

  // 4️⃣ Log the activity
  await createActivityLog({
    module: "DEAL",
    message: logMessage,
    dealId: id,
    isRead: false,
  });

  res.status(200).json({ message: "Deal updated successfully", data: updatedDeal });
});
const deleteDeal = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  await deleteDealById(id);
  res.status(200).json({ message: "Deal deleted successfully" });
});

module.exports = {
  getDeals,
  getSingleDeal,
  createNewDeal,
  updateDeal,
  deleteDeal,
};
