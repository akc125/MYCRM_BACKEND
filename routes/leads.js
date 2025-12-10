const express = require("express");
const router = express.Router();
const {
  getLeads,
  getSingleLead,
  createNewLead,
  updateLead,
  deleteLead,
} = require("../controllers/leads");
const { verifyUser, verifyToken } = require("../middleWares/jwtHandler");

router
  .route("/")
  .get( getLeads)
  .post(createNewLead);
router.route("/:id").get(getSingleLead).put(updateLead).delete(deleteLead);

module.exports = router;
