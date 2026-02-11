const mongoose = require("mongoose");

const subscriptionschema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, },
  plan: { type: mongoose.Schema.Types.ObjectId, ref: "plan", required: true, },
  status: { type: String, enum: ["active", "expired"], default: "active" },
  startDate: Date,
  endDate: Date,
});

module.exports = mongoose.model("Subscription", subscriptionschema);
