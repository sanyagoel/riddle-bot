const mongoose = require("mongoose");

const riddlePoolSchema = new mongoose.Schema({
  question: String,
  answer: String,
  used: {
    type: Boolean,
    default: false
  }
});

module.exports = mongoose.model("RiddlePool", riddlePoolSchema);