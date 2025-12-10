const asyncHandler = require("../middleWares/asyncHandler");
const {
  createMeeting,
  getAllMeetings,
  updateMeeting,
} = require("../repositories/meetings");

const ErrorResponse = require("../utils/errorResponse");

const getMeetings = asyncHandler(async (req, res) => {
  const { search, module, leadId ,dealId} = req.query;

  const data = await getAllMeetings({
    search: search || undefined,
    leadId: leadId || undefined,
    module: module || undefined,
    dealId: dealId || undefined,
  });

  res.status(200).json({
    data: data.rows,
    total: data.count,
  });
});

const createNewMeeting = asyncHandler(async (req, res, next) => {
  const {
    title,
    startDate,
    startTime,
    endTime,
    createdBy,
    attendees,
    location,
    leadId,
    module,
    reminder,
    dealId,
    note,
  } = req.body;

  // if (!title || !startDate || !startTime || !endTime || !createdBy) {
  //   return next(new ErrorResponse("All required fields must be provided", 400));
  // }

  const data = await createMeeting({
    title,
    startDate,
    startTime,
    endTime,
    createdBy,
    attendees,
    dealId,
    leadId,
    location,
    module,
    reminder,
    note,
  });

  res.status(201).json({ message: "Meeting created successfully", data });
});

const editMeeting = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const updatedData = req.body;

  if (!id) {
    return next(new ErrorResponse("Meeting ID is required", 400));
  }

  const updatedMeeting = await updateMeeting(id, updatedData);

  if (!updatedMeeting) {
    return next(new ErrorResponse("Meeting not found", 404));
  }

  res.status(200).json({
    message: "Meeting updated successfully",
    data: updatedMeeting,
  });
});

module.exports = {
  getMeetings,
  createNewMeeting,
  editMeeting,
};
