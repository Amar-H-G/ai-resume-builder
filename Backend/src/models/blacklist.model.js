const mongoose = require("mongoose");

const blackListTokenScema = new mongoose.Schema(
  {
    token: {
      type: String,
      required: [true, "Token is required to added into blacklist"],
    },
  },
  {
    timestamps: true,
  },
);

const tokenBlackListModel = mongoose.model(
  "blackListToken",
  blackListTokenScema,
);

module.exports = tokenBlackListModel;
