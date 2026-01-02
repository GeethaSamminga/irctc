const mongoose = require("mongoose");

const passengerSchema = new mongoose.Schema({
  name: String,
  age: Number,
  gender: String,
  berthPreference: String
});

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  paymentDetails: {
    card: String,
    upi: String
  },
  passengers: [passengerSchema],
  isAdmin: { type: Boolean, default: false }
});

module.exports = mongoose.model("User", userSchema);
