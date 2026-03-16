const Riddle = require("../models/Riddle");
const Score = require("../models/Score");

module.exports = {
  name: "answer",

  async execute(message, args) {

    const guess = args.join(" ").toLowerCase().trim();
    const riddle = await Riddle.findOne().sort({ createdAt: -1 });

    if (!riddle) {
      return message.reply("No riddle today.");
    }

    if (riddle.solved) {
      return message.reply("Riddle already solved.");
    }

    const correctAnswer = riddle.answer.toLowerCase().trim();

    if (guess === correctAnswer) {

      await message.react("✅");

      riddle.solved = true;
      riddle.winner = message.author.id;
      await riddle.save();

      let userScore = await Score.findOne({ userId: message.author.id });

      if (!userScore) {
        userScore = await Score.create({
          userId: message.author.id,
          username: message.author.username,
          points: 0
        });
      }

      userScore.points += 10;
      await userScore.save();

      message.channel.send(
        `🎉 ${message.author} got the correct answer!\n\nAnswer: **${riddle.answer}**\n+10 points`
      );

    } else {

      await message.react("❌");

    }

  }
};