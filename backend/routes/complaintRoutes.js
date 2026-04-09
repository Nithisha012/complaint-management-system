const express = require("express");
const router = express.Router();
const Complaint = require("../models/Complaint");

// Add complaint
router.post("/add", async (req, res) => {
  const c = new Complaint(req.body);
  await c.save();
  res.send("Added");
});

// Get all complaints
router.get("/all", async (req, res) => {
  const data = await Complaint.find();
  res.json(data);
});

// Update complaint
router.put("/update/:id", async (req, res) => {
  await Complaint.findByIdAndUpdate(req.params.id, req.body);
  res.send("Updated");
});

module.exports = router;