const mongoose = require("mongoose");

const userScema = new mongoose.Schema({
  username: {
    type: String,
    unique: [true, "Username already exist"],
    required: true,
  },
  email: {
    type: String,
    unique: [true, "Email already exist"],
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
});

const userModel = mongoose.model("user", userScema);

module.exports = userModel;
