const express = require("express");
const router = express.Router();
const { getEmails, createemail } = require("../controllers/email");
const { upload } = require("../middleWares/multer");

router.route("/").get(getEmails).post(upload, createemail);

module.exports = router;
