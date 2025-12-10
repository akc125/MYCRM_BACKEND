const Role = require("../models/role");

const createRole = (notData) => {
  return new Promise((resolve, reject) => {
    Role.create(notData)
      .then((data) => resolve(data))
      .catch((error) => reject(error));
  });
};

const getAllRole = async () => {
  return await Role.findAndCountAll({});
};

module.exports = {
  getAllRole,
  createRole,
};
