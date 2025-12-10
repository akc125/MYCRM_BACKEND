const express = require("express");
const router = express.Router();

const {
  getDeals,
  getSingleDeal,
  createNewDeal,
  updateDeal,
  deleteDeal,
} = require("../controllers/deals");

router.route("/")
  .get(getDeals)
  .post(createNewDeal);

router.route("/:id")
  .get(getSingleDeal)
  .put(updateDeal)
  .delete(deleteDeal);

module.exports = router;
