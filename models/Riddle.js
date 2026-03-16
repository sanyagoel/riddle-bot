const mongoose = require("mongoose");

const riddleSchema = new mongoose.Schema({
  question: String,
  answer: String,
  solved: {
    type: Boolean,
    default: false
  },
  winner: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Riddle", riddleSchema);