const asyncHandler = require("../middleWares/asyncHandler");
const {
  createActivityLog,
  getAllActivityLogs,
  updateActivityLog,
} = require("../repositories/activitiLog");
const ErrorResponse = require("../utils/errorResponse");

const getActivityLogs = asyncHandler(async (req, res) => {
  const { module, leadId, dealId, isRead } = req.query;

  const data = await getAllActivityLogs({
    module: module || undefined,
    leadId: leadId || undefined,
    dealId: dealId || undefined,
    isRead: isRead || undefined,  // <-- Potential issue here
  });

  res.status(200).json({
    data: data.rows,
    count: data.count,
  });
});

const createActivity = asyncHandler(async (req, res, next) => {
  const { module, message, leadId, dealId, isRead } = req.body;

  if (!module) {
    return next(new ErrorResponse("Module is required", 400));
  }

  const data = await createActivityLog({
    module,
    message,
    leadId,
    dealId,
    isRead,
  });

  res.status(201).json({
    message: "Activity log created successfully",
    data,
  });
});

const updateActivity = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const updatedData = req.body;
  if (!id) {
    return next(new ErrorResponse("Activity log ID is required", 400));
  }

  const updatedLog = await updateActivityLog(id, updatedData);

  if (!updatedLog) {
    return next(new ErrorResponse("Activity log not found", 404));
  }

  res.status(200).json({
    message: "Activity log updated successfully",
    data: updatedLog,
  });
});

module.exports = {
  getActivityLogs,
  createActivity,
  updateActivity,
};
