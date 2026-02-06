const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  customerName: String,
  phone: String,
  items: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Order", OrderSchema);
