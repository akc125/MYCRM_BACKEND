const express = require("express");
const router = express.Router();
const { makeCall } = require("../controllers/twilio_call");

router.route("/").post(makeCall);
module.exports = router;
