// controllers/attachmentController.js
const asyncHandler = require("../middleWares/asyncHandler");
const ErrorResponse = require("../utils/errorResponse");
const {
  createAttachment,
  getAllAttachments,
  deleteAttachment,
} = require("../repositories/attachments");
const path = require("path");
const fs = require("fs");

// GET all attachments for a module and record
const getAttachments = asyncHandler(async (req, res) => {
  const { module, recordId, search } = req.params;

  if (!module || !recordId) {
    return res
      .status(400)
      .json({ message: "module and recordId are required" });
  }

  const data = await getAllAttachments({
    module,
    recordId,
    search: search || undefined,
  });

  res.status(200).json({ data });
});

// POST upload attachment
const uploadAttachment = asyncHandler(async (req, res, next) => {
  const { module, recordId, userId } = req.params;
  if (!module || !recordId || !userId) {
    return next(
      new ErrorResponse("module, recordId, and userId are required", 400)
    );
  }

  if (!req.fl) {
    return next(new ErrorResponse("No file uploaded", 400));
  }

  const fileData = {
    file_name: req.fl,
    file_url: `http://localhost:3000/files/photos/${req.fl}`,
    module,
    recordId,
    uploadedBy: userId,
  };

  const data = await createAttachment(fileData);

  res.status(201).json({ message: "File uploaded successfully", data });
});

// DELETE attachment by ID
const removeAttachment = asyncHandler(async (req, res, next) => {
  const { id } = req.params;

  const attachment = await deleteAttachment(id);

  if (!attachment) {
    return next(new ErrorResponse("Attachment not found", 404));
  }

  // Optional: delete file from local storage
  // const filePath = path.join(__dirname, "../uploads", attachment.file_name);
  // if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

  res.status(200).json({ message: "Attachment deleted successfully" });
});

module.exports = {
  getAttachments,
  uploadAttachment,
  removeAttachment,
};
