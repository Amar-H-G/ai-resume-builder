const userModel = require("../models/user.model");
const tokenBlackListModel = require("../models/blacklist.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { response } = require("../app");

const registerController = async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(404).json({ message: "Please Provide All Detailes" });
  }

  const checkExistsUser = await userModel.findOne({
    $or: [{ username }, { email }],
  });
  if (checkExistsUser) {
    return res.status(404).json({ message: "Account Already Exists" });
  }

  //Hashing
  const hashPassword = await bcrypt.hash(password, 10);
  const user = await userModel.create({
    username,
    email,
    password: hashPassword,
  });

  const token = jwt.sign(
    {
      id: user._id,
      username: user.username,
    },
    process.env.JWT_SECRET_KEY,
    { expiresIn: "1d" },
  );

  res.cookie("token", token);

  res.status(201).json({
    message: "User Registered successfully",
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
    },
  });
};

const loginCntroller = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(404).json({ message: "Please provide all information" });
  }
  const user = await userModel.findOne({ email });
  if (!user) {
    return res.status(404).json({ message: "Email account not exists" });
  }
  const isValidPassword = await bcrypt.compare(password, user.password);
  if (!isValidPassword) {
    return res.status(404).json({ message: "Invalid Email or Password" });
  }

  const token = jwt.sign(
    {
      id: user._id,
      username: user.username,
    },
    process.env.JWT_SECRET_KEY,
    { expiresIn: "1d" },
  );

  res.cookie("token", token);

  res.status(200).json({
    messsage: "User Loggedin succcessfully",
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
    },
  });
};

const logoutController = async (req, res) => {
  const token = req.cookies?.token;
  if (token) {
    await tokenBlackListModel.create({ token });
  }
  res.clearCookie("token");
  res.status(200).json({
    message: "Logout Successfully",
  });
};

const getUserInfo = async (req, res) => {
  const user = await userModel.findById(req.user.id);
  res.status(200).json({
    message: "User Detailes Fetch Successfully",
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
    },
  });
};

module.exports = {
  registerController,
  loginCntroller,
  logoutController,
  getUserInfo,
};
