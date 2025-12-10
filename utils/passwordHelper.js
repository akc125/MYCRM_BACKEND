const bcrypt = require("bcryptjs");
const salt = bcrypt.genSaltSync(10);

const hashPassword = (password) => {
  var hashed = bcrypt.hashSync(password, salt);
  return hashed;
};
const comparePassword = (plainPassword, hashedPassword) => {
  const isMatching = bcrypt.compareSync(plainPassword, hashedPassword);
  return isMatching;
};
module.exports = { hashPassword,comparePassword };
