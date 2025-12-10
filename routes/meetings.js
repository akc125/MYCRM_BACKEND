const express = require("express");
const router = express.Router();
const {
  getMeetings,
  createNewMeeting,
  editMeeting,
} = require("../controllers/meetings");

router.route("/").get(getMeetings).post(createNewMeeting);
router.route("/:id").put(editMeeting);

module.exports = router;
