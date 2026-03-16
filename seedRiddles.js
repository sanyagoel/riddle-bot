const mongoose = require("mongoose");
require("dotenv").config();

const RiddlePool = require("./models/RiddlePool");

mongoose.connect(process.env.MONGO_URI);

const riddles = [
{ question: "The more you take, the more you leave behind. What am I?", answer: "footsteps" },
{ question: "What has an eye but cannot see?", answer: "needle" },
{ question: "What has a ring but no finger?", answer: "phone" },
{ question: "What is always in front of you but can't be seen?", answer: "future" },
{ question: "What can fill a room but takes up no space?", answer: "light" },

{ question: "What goes up but never comes down?", answer: "age" },
{ question: "What has many teeth but cannot bite?", answer: "comb" },
{ question: "What begins with T, ends with T, and has tea in it?", answer: "teapot" },
{ question: "What building has the most stories?", answer: "library" },
{ question: "What can you catch but not throw?", answer: "cold" },
{ question: "What is full of holes but still holds water?", answer: "sponge" },
{ question: "What has legs but doesn't walk?", answer: "table" },
{ question: "What runs but never walks?", answer: "river" },
{ question: "What has one head, one foot, and four legs?", answer: "bed" },
{ question: "What can fly without wings?", answer: "time" },

{ question: "What has cities, rivers, and mountains but no houses?", answer: "map" },
{ question: "What gets bigger the more you take away?", answer: "hole" },
{ question: "What is always coming but never arrives?", answer: "tomorrow" },
{ question: "What can break without being touched?", answer: "promise" },
{ question: "What has a thumb and four fingers but is not alive?", answer: "glove" },
{ question: "What has ears but cannot hear?", answer: "corn" },
{ question: "What goes through towns and fields but never moves?", answer: "road" },
{ question: "What can you hold in your right hand but not in your left?", answer: "left hand" },
{ question: "What has a face and two hands but no arms or legs?", answer: "clock" },
{ question: "What kind of band never plays music?", answer: "rubber band" }
];

async function seed() {

await RiddlePool.insertMany(
  riddles.map(r => ({ ...r, used: false }))
);

console.log("30 riddles inserted");
mongoose.disconnect();

}

seed();