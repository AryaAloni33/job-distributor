require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");

const app = express();

// connect to database
connectDB();

// middleware (THIS IS IMPORTANT)
app.use(express.json());

// routes (THIS LINE MUST EXIST)
app.use("/jobs", require("./routes/jobs"));

app.get("/", (req, res) => {
  res.send("Server running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
