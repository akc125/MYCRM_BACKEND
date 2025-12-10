const express = require("express");
const router = express.Router();

const {
  getAttachments,
  uploadAttachment,
  removeAttachment,
} = require("../controllers/attachments");
const { upload } = require("../middleWares/multer");

router.get("/:module/:recordId/attachments", getAttachments);

router.post("/:module/:recordId/:userId/attachments",upload, uploadAttachment);

router.delete("/attachments/:id", removeAttachment);

module.exports = router;
