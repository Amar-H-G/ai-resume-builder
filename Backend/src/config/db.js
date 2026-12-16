const mongoose = require("mongoose");

async function connectWithDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected With DB");
  } catch (error) {
    console.log(error);
  }
}

module.exports = connectWithDB;
