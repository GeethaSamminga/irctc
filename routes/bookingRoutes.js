const express = require("express");
const Booking = require("../models/Booking");
const {auth} = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/book", auth, async (req, res) => {
  const booking = await Booking.create({
    userId: req.user.id,
    ...req.body,
    paymentStatus: "SUCCESS"
  });
  res.json(booking);
});

router.put("/cancel/:id", auth, async (req, res) => {
  const booking = await Booking.findByIdAndUpdate(
    req.params.id,
    { status: "CANCELLED" },
    { new: true }
  );
  res.json(booking);
});

module.exports = router;
