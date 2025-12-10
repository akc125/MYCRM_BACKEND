const express = require("express");
const router = express.Router();
const {
  getCallLogs,
  createcalllog,
  editCallLog,
} = require("../controllers/callLog");

router.route("/").get(getCallLogs).post(createcalllog);
router.route("/:id").put(editCallLog);

module.exports = router;
