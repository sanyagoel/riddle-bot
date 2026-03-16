const cron = require("node-cron");
const Riddle = require("../models/Riddle");
const RiddlePool = require("../models/RiddlePool");

module.exports = (client) => {

  async function postRiddle() {

    console.log("Posting new riddle:", new Date());

    const channel = client.channels.cache.get(process.env.CHANNEL_ID);
    if (!channel) {
      console.log("Channel not found.");
      return;
    }

    const lastRiddle = await Riddle.findOne().sort({ createdAt: -1 });

    if (lastRiddle && !lastRiddle.solved) {

      await channel.send(
        `⏰ **Time's up!**\n\nThe answer to the previous riddle was: **${lastRiddle.answer}**`
      );

      lastRiddle.solved = true;
      await lastRiddle.save();
    }

    let riddle = await RiddlePool.aggregate([
      { $match: { used: false } },
      { $sample: { size: 1 } }
    ]);

    riddle = riddle[0];

    if (!riddle) {

      console.log("All riddles used. Resetting pool.");

      await RiddlePool.updateMany({}, { used: false });

      const newPick = await RiddlePool.aggregate([
        { $sample: { size: 1 } }
      ]);

      riddle = newPick[0];
    }

    await RiddlePool.updateOne(
      { _id: riddle._id },
      { used: true }
    );

    await Riddle.create({
      question: riddle.question,
      answer: riddle.answer
    });

    await channel.send(
`🧩 **New Riddle**

${riddle.question}

Reply using \`!answer your_guess\``
    );

  }

  postRiddle();

  cron.schedule("0 */2 * * *", postRiddle);

};