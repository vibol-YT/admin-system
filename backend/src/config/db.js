const mysql = require("mysql2/promise");

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Test connection
db.getConnection()
  .then((conn) => {
    console.log(" Database connected successfully");
    conn.release();
  })
  .catch((err) => {
    console.log("DB connection failed:", err.message);
  });

module.exports = db;