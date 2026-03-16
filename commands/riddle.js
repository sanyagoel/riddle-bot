const Riddle = require("../models/Riddle");

module.exports = {
  name: "riddle",

  async execute(message) {

    const riddle = await Riddle.findOne().sort({ createdAt: -1 });

    if (!riddle) {
      return message.reply("No riddle posted today yet.");
    }

    message.reply(`🧩 Today's Riddle:\n\n${riddle.question}`);

  }
};