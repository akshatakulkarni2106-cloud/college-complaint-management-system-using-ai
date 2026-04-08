const mysql = require("mysql2");

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "root",
  database: "complaint_db",
  waitForConnections: true,
  connectionLimit: 10,
});

// Test the connection
db.getConnection((err, connection) => {
  if (err) {
    console.log("MySQL connection failed:", err);
  } else {
    console.log("MySQL Connected Successfully");
    connection.release(); // important: give it back to the pool
  }
});

module.exports = db;