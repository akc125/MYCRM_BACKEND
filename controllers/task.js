const asyncHandler = require("../middleWares/asyncHandler");
const { createTask, getAllTasks, updateTask } = require("../repositories/task");
const ErrorResponse = require("../utils/errorResponse");

const getTasks = asyncHandler(async (req, res) => {
  const { search, module, leadId,dealId } = req.query;

  const data = await getAllTasks({
    search: search || undefined,
    module: module || undefined,
    leadId: leadId || undefined,
    dealId: dealId || undefined,
  });

  res.status(200).json({
    data: data.rows,
  });
});

const createTasks = asyncHandler(async (req, res, next) => {
  const {
    taskName,
    date,
    time,
    taskType,
    priority,
    compleated,
    assignedTo,
    module,
    note,
    userId,
    leadId,
    dealId,
  } = req.body;

//   if (!taskName || !userId || !leadId) {
//     return next(
//       new ErrorResponse("Task name, userId, and leadId are required", 400)
//     );
//   }

  const data = await createTask({
    taskName,
    date,
    time,
    taskType,
    priority,
    assignedTo,
    note,
    compleated,
    module,
    userId,
    leadId,
    dealId,
  });

  res.status(201).json({
    message: "Task created successfully",
    data,
  });
});

const editTask = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const updatedData = req.body;

  if (!id) {
    return next(new ErrorResponse("Task ID is required", 400));
  }

  const updatedTask = await updateTask(id, updatedData);

  if (!updatedTask) {
    return next(new ErrorResponse("Task not found", 404));
  }

  res.status(200).json({
    message: "Task updated successfully",
    data: updatedTask,
  });
});

module.exports = {
  getTasks,
  createTasks,
  editTask,
};
