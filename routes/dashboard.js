const express = require("express");
const router = express.Router();
const { centralData } = require("../controllers/dashboard");

router.route("/").get(centralData);

module.exports = router;
