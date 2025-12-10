const express = require("express");
const router = express.Router();
const {
  registerUsers,
  getUsers,
  Login,
  forgotPassword,
  resetPassword,
  deleteUserById,
} = require("../controllers/user");

router.route("/").get(getUsers).post(registerUsers);
router.route("/login").post(Login);
router.route("/:id").delete(deleteUserById);
router.route("/forgot-password").post(forgotPassword);
router.route("/reset-password/:token").post(resetPassword);

module.exports = router;
