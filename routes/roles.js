const express = require("express");
const router = express.Router();
const { getRoles, createRoles } = require("../controllers/role");

router.route("/").get(getRoles).post(createRoles);

module.exports = router;
