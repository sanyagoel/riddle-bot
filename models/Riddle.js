const mongoose = require("mongoose");

const riddleSchema = new mongoose.Schema({
  question: String,
  answer: String,
  date: String,
  solved: {
    type: Boolean,
    default: false
  },
  winner: String
});

module.exports = mongoose.model("Riddle", riddleSchema);