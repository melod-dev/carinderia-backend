const mongoose = require("mongoose");

const MenuItemSchema = new mongoose.Schema({
  name: String,
  price: Number,
  available: Boolean
});

module.exports = mongoose.model("MenuItem", MenuItemSchema);
