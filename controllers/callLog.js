const asyncHandler = require("../middleWares/asyncHandler");
const { createActivityLog } = require("../repositories/activitiLog");
const {
  createCallLog,
  getAllCallLogs,
  updateCallLog,
} = require("../repositories/callLog");
const ErrorResponse = require("../utils/errorResponse");

const getCallLogs = asyncHandler(async (req, res) => {
  const { search, module, leadId, dealId } = req.query;

  const data = await getAllCallLogs({
    search: search || undefined,
    module: module || undefined,
    leadId: leadId || undefined,
    dealId: dealId || undefined,
  });

  res.status(200).json({
    data: data.rows,
  });
});

const createcalllog = asyncHandler(async (req, res, next) => {
  const {
    connected,
    callOutcome,
    module,
    date,
    time,
    note,
    userId,
    leadId,
    dealId,
  } = req.body;

  if (connected === undefined || !callOutcome || !date || !time || !userId) {
    return next(new ErrorResponse("All required fields must be provided", 400));
  }

  const data = await createCallLog({
    connected,
    callOutcome,
    date,
    module,
    time,
    note,
    userId,
    leadId,
    dealId,
  });
  await createActivityLog({
    module: module,
    message: `${userId} Called ( ${connected})`,
    isRead: false,
    leadId: leadId,
    dealId: dealId,
  });
  res.status(201).json({ message: "Call log created successfully", data });
});

const editCallLog = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const updatedData = req.body;

  if (!id) {
    return next(new ErrorResponse("Call log ID is required", 400));
  }

  const updatedLog = await updateCallLog(id, updatedData);

  if (!updatedLog) {
    return next(new ErrorResponse("Call log not found", 404));
  }
  await createActivityLog({
    module: "",
    message: ` Call updated`,
    isRead: false,
  });
  res.status(200).json({
    message: "Call log updated successfully",
    data: updatedLog,
  });
});

module.exports = {
  getCallLogs,
  createcalllog,
  editCallLog,
};
