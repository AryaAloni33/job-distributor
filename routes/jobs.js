const express = require("express");
const Job = require("../models/Job");

const router = express.Router();

// Create a new job
router.post("/", async (req, res) => {
  // TODO: Validate input
  // TODO: Add authentication

  const job = await Job.create({
    type: req.body.type,
    payload: req.body.payload
  });

  res.json({
    message: "Job created",
    jobId: job._id
  });
});

// Get job by ID
router.get("/:id", async (req, res) => {
  // TODO: Authorization checks

  const job = await Job.findById(req.params.id);
  res.json(job);
});

module.exports = router;
