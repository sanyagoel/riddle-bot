const cron = require("node-cron");
const riddles = require("../riddles/riddles.json");
const Riddle = require("../models/Riddle");

module.exports = (client) => {

cron.schedule("0 12 * * *", async () => {

  const channel = client.channels.cache.get(process.env.CHANNEL_ID);

  const random = riddles[Math.floor(Math.random() * riddles.length)];

  const today = new Date().toDateString();

  await Riddle.create({
    question: random.question,
    answer: random.answer,
    date: today
  });

  channel.send(`🧩 **Daily Riddle**\n\n${random.question}\n\nReply using \`!answer your_guess\``);

});

};