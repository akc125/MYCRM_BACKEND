const express = require("express");
const router = express.Router();
const {
  getTasks,
  createTasks,
  editTask,
} = require("../controllers/task");

router.route("/").get(getTasks).post(createTasks);
router.route("/:id").put(editTask);

module.exports = router;
