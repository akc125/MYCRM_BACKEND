const express = require("express");
const router = express.Router();
const {
  getActivityLogs,
  createActivity,
  updateActivity
} = require("../controllers/activityLog");

router.get("/", getActivityLogs);
router.post("/", createActivity);
router.put("/:id", updateActivity);

module.exports = router;
