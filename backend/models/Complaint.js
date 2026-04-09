const mongoose = require("mongoose");

const ComplaintSchema = new mongoose.Schema({
  title: String,
  description: String,
  status: { type: String, default: "Pending" },
  response: { type: String, default: "" }
});

module.exports = mongoose.model("Complaint", ComplaintSchema);