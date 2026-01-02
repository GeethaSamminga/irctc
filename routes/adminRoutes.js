const express = require("express");
const Train = require("../models/Train");
const {auth} = require("../middleware/authMiddleware");


const router = express.Router();

router.post("/add-train", auth(true), async (req, res) => {
  const train = await Train.create(req.body);
  res.json(train);
});

module.exports = router;
