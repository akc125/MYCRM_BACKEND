const asyncHandler = require("../middleWares/asyncHandler");
const { getAllRole, createRole } = require("../repositories/role");
const ErrorResponse = require("../utils/errorResponse");

const getRoles = asyncHandler(async (req, res) => {
  const data = await getAllRole();
  res.status(200).json({
    data: data.rows,
  });
});

const createRoles = asyncHandler(async (req, res, next) => {
  const { name } = req.body;

  const data = await createRole({
    name,
  });

  res.status(201).json({ message: "Note created successfully", data });
});

module.exports = {
  getRoles,
  createRoles,
};
