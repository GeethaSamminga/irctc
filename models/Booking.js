const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  trainId: mongoose.Schema.Types.ObjectId,
  passengers: Array,
  class: String,
  status: {
    type: String,
    enum: ["CONFIRMED", "CANCELLED"],
    default: "CONFIRMED"
  },
  paymentStatus: String
});

module.exports = mongoose.model("Booking", bookingSchema);
