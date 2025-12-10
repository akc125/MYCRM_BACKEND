const express = require("express");
const router = express.Router();
const { getNotes, createnote } = require("../controllers/notes");

router.route("/").get(getNotes).post(createnote);

module.exports = router;
