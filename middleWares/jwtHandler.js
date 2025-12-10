const { verifyTokensBase } = require("../utils/jwtHelper");
const { getUser } = require("../repositories/user");

const verifyToken = async (req, res, next) => {
  const token = req.headers["authorization"];
  if (token && token.startsWith("Bearer ")) {
    try {
      const result = await verifyTokensBase(token);
      req.userId = result.userId;
      next();
    } catch (error) {
      return res.status(401).json({ message: "Invalid token" });
    }
  } else {
    return res.status(401).json({ message: "No token provided" });
  }
};

const verifyUser = (allowedRoles = []) => {
  return async (req, res, next) => {
    try {
      const allUsers = await getUser();
      const user = allUsers.find((u) => u.id === req.userId);

      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      const userRoles = user.Roles.map((r) => r.name.trim());
      const hasRole = allowedRoles.some((role) => userRoles.includes(role));

      if (!hasRole) {
        return res.status(403).json({ message: "You don’t have permission" });
      }

      next();
    } catch (error) {
      return res.status(500).json({ message: "Server error", error });
    }
  };
};

module.exports = { verifyToken, verifyUser };
