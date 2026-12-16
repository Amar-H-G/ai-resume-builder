const jwt = require("jsonwebtoken");
const tokenBlackListModel = require("../models/blacklist.model");

const authUser = async (req, res, next) => {
  const token = req.cookies?.token;

  if (!token) {
    return res.status(401).json({
      message: "Token Not Found",
    });
  }

  const isBlackListToken = await tokenBlackListModel.findOne({ token });
  if (isBlackListToken) {
    return res.status(404).json({
      message: "Invalid Token",
    });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
    req.user = decoded;
  } catch (error) {
    res.status(401).json({
      message: "Invalid Token",
    });
  }
  return next();
};

module.exports = { authUser };
