const router = require("express").Router();
const Order = require("../models/Order");

router.get("/", async (req, res) => {
  res.json(await Order.find().sort({ createdAt: -1 }));
});

router.post("/", async (req, res) => {
  res.json(await Order.create(req.body));
});

module.exports = router;
