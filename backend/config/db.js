const mysql = require("mysql2/promise");
require("dotenv").config();

// Use a connection pool and exported promise-based pool
const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "oreo",
  database: process.env.DB_NAME || "agriculturesupplychain",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

pool.getConnection()
  .then((conn) => {
    conn.release();
    console.log("Connected to MySQL database (pool)");
  })
  .catch((err) => {
    console.error("Database connection failed:", err);
  });

module.exports = pool;