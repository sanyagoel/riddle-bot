const Score = require("../models/Score");

module.exports = {
  name: "leaderboard",

  async execute(message) {

    const top = await Score.find().sort({ points: -1 }).limit(10);

    let text = "🏆 **Riddle Leaderboard**\n\n";

    top.forEach((user, i) => {
      text += `${i+1}. ${user.username} - ${user.points} pts\n`;
    });

    message.channel.send(text);

  }
};