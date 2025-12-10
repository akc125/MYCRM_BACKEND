const jwt = require("jsonwebtoken");
const errorHandler = require("../middleWares/errorHandler");
const SECRET = "dfg@34dfbn";

const createJwtWebToken = (userId) => {
  const token = jwt.sign({ userId: userId }, SECRET);
  return token;
};

const verifyTokensBase = (token) => {
  const formatedToken = token.replace("Bearer ", "");
  return new Promise((resolve, reject) => {
    jwt.verify(formatedToken, SECRET, (err, decoded) => {
      if (err) {
        return reject({ valid: false, error: err });
      } else {
        resolve({ valid: true, userId: decoded.userId });
      }
    });
  });
};
module.exports = { createJwtWebToken,verifyTokensBase };
