const Riddle = require("../models/Riddle");

module.exports = {
  name: "riddle",

  async execute(message) {

    const today = new Date().toDateString();

    const riddle = await Riddle.findOne({ date: today });

    if (!riddle) {
      return message.reply("No riddle posted today yet.");
    }

    message.reply(`🧩 Today's Riddle:\n\n${riddle.question}`);

  }
};