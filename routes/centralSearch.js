const express = require("express");
const router = express.Router();
const { centralSearch } = require("../controllers/centralSearch");

router.route("/").get(centralSearch);

module.exports = router;
