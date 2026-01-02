const express = require("express");
const Train = require("../models/Train");

const router = express.Router();

router.get("/search", async (req, res) => {
  const { source, destination, date } = req.query;
  const trains = await Train.find({ source, destination, date });
  res.json(trains);
});


module.exports = router;
