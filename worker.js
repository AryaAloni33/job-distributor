require("dotenv").config();
const mongoose = require("mongoose");
const Job = require("./models/Job");

mongoose.connect(process.env.MONGO_URI);

console.log("Worker started (WIP)");

const processJob = async () => {

  // ❌ NOT ATOMIC – race condition if multiple workers run
  const job = await Job.findOne({ status: "pending" });

  if (!job) return;

  job.status = "processing";
  await job.save();

  try {
    console.log("Processing job:", job._id);

    // Simulate heavy task
    await new Promise(resolve => setTimeout(resolve, 3000));

    job.status = "completed";
    await job.save();

  } catch (err) {

    // ❌ No retry limit or backoff
    job.status = "failed";
    job.retries += 1;
    await job.save();
  }

  // TODO:
  // - Atomic locking using findOneAndUpdate
  // - Retry limit & backoff
  // - Dead-letter queue
};

setInterval(processJob, 2000);
