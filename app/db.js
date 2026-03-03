const { Pool } = require("pg");

const pool = new Pool({
  user: process.env.DB_USER || "postgres",
  host: process.env.DB_HOST || "localhost",
  database: process.env.DB_NAME || "jobboard",
  password: process.env.DB_PASSWORD || "postgres",
  port: 5432,
});

module.exports = pool;