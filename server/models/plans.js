const mongoose = require("mongoose");

const planSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  price: {
    type: String,
  },
  features: {
    type: [String],
  },
  duration: {
    type: Number,
  },
});

module.exports = mongoose.model("plan", planSchema);
