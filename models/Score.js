const mongoose = require("mongoose");

const scoreSchema = new mongoose.Schema({
  userId: String,
  username: String,
  points: {
    type: Number,
    default: 0
  }
});

module.exports = mongoose.model("Score", scoreSchema);