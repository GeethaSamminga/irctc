const mongoose = require("mongoose");

const trainSchema = new mongoose.Schema({
  trainNumber: String,
  trainName: String,
  source: String,
  destination: String,
  date: String,
  classes: {
    sleeper: Number,
    ac: Number
  }
});

module.exports = mongoose.model("Train", trainSchema);


