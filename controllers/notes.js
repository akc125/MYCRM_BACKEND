const asyncHandler = require("../middleWares/asyncHandler");
const { createNote, getAllNote } = require("../repositories/notes");
const ErrorResponse = require("../utils/errorResponse");

const getNotes = asyncHandler(async (req, res) => {
  const { search, module, leadId, dealId } = req.query;

  const data = await getAllNote({
    search: search || undefined,
    module: module || undefined,
    leadId: leadId || undefined,
    dealId: dealId || undefined,
  });

  res.status(200).json({
    data: data.rows,
  });
});

const createnote = asyncHandler(async (req, res, next) => {
  const { content, module, userId, leadId, dealId } = req.body;

  const data = await createNote({
    content,
    module,
    userId,
    leadId,
    dealId,
  });

  res.status(201).json({ message: "Note created successfully", data });
});

module.exports = {
  getNotes,
  createnote,
};
