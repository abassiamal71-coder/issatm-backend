const mysql = require("mysql2");

// ⚙️ connexion
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", // حط password متاعك كان عندك
  database: "issat_db"
});

// 🔌 connect
db.connect((err) => {
  if (err) {
    console.log("❌ DB connection failed:", err);
  } else {
    console.log("✅ Connected to MySQL");
  }
});

module.exports = db;