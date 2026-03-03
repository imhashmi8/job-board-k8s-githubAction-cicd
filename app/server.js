require("dotenv").config();
const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Health Check (for Kubernetes probes)
app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK" });
});

// Create Job
app.post("/jobs", async (req, res) => {
  const { title, company, location, description } = req.body;

  try {
    const result = await pool.query(
      "INSERT INTO jobs (title, company, location, description) VALUES ($1,$2,$3,$4) RETURNING *",
      [title, company, location, description]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error creating job");
  }
});

// Get All Jobs
app.get("/jobs", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM jobs ORDER BY id DESC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).send("Error fetching jobs");
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});