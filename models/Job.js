const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({
  type: {
    type: String,
    required: true
  },

  payload: {
    type: Object
  },

  status: {
    type: String,
    enum: ["pending", "processing", "completed", "failed"],
    default: "pending"
  },

  retries: {
    type: Number,
    default: 0
  }

  // TODO:
  // - Add priority field
  // - Add maxRetries
  // - Add scheduledAt for delayed jobs
}, { timestamps: true });

module.exports = mongoose.model("Job", jobSchema);
