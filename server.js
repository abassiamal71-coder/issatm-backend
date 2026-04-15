const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const mysql = require("mysql2");

const app = express();

// =======================
// ⚙️ CONFIG
// =======================
const SECRET = "SECRET_KEY";

// =======================
// 🛡️ MIDDLEWARES
// =======================
app.use(cors());
app.use(express.json());

// =======================
// 🗄️ DATABASE CONNECTION
// =======================
const db = mysql.createConnection({
  host: "192.168.1.175", // 🔥 بدلها بـ IP متاع PC إلي فيه MySQL
  user: "root",          // ولا amal إذا عملت user جديد
  password: "",          // ولا 1234 إذا بدلت
  database: "school_app"
});

db.connect((err) => {
  if (err) {
    console.log("DB Error:", err);
  } else {
    console.log("Connected to MySQL ✅");
  }
});

// =======================
// 🔐 VERIFY TOKEN
// =======================
function verifyToken(req, res, next) {
  const token = req.headers["authorization"];

  if (!token) {
    return res.status(403).json({ message: "Token required ❌" });
  }

  jwt.verify(token, SECRET, (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: "Invalid token ❌" });
    }

    req.user = decoded;
    next();
  });
}

// =======================
// 🧪 TEST
// =======================
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

// =======================
// 🔐 LOGIN
// =======================
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email = ?",
    [email],
    async (err, result) => {
      if (err) return res.json(err);

      if (result.length === 0) {
        return res.status(401).json({ message: "User not found ❌" });
      }

      const user = result[0];

      const match = await bcrypt.compare(password, user.password);

      if (!match) {
        return res.status(401).json({ message: "Wrong password ❌" });
      }

      const token = jwt.sign(
        { id: user.id, role: user.role },
        SECRET,
        { expiresIn: "1d" }
      );

      res.json({
        message: "Login successful ✅",
        token,
        user
      });
    }
  );
});

// =======================
// 🆕 SIGNUP
// =======================
app.post("/signup", async (req, res) => {
  const { email, password, role } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  db.query(
    "INSERT INTO users (email, password, role) VALUES (?, ?, ?)",
    [email, hashedPassword, role || "student"],
    (err, result) => {
      if (err) return res.json(err);

      res.json({ message: "User created ✅" });
    }
  );
});

// =======================
// 📢 ANNONCES
// =======================

// GET
app.get("/annonces", (req, res) => {
  db.query("SELECT * FROM annonces", (err, result) => {
    res.json(result);
  });
});

// ADD
app.post("/annonces", (req, res) => {
  const { title, content } = req.body;

  db.query(
    "INSERT INTO annonces (title, content) VALUES (?, ?)",
    [title, content],
    () => {
      res.json({ message: "Annonce ajoutée ✅" });
    }
  );
});

// UPDATE
app.put("/annonces/:id", (req, res) => {
  const { title, content } = req.body;

  db.query(
    "UPDATE annonces SET title=?, content=? WHERE id=?",
    [title, content, req.params.id],
    () => {
      res.json({ message: "Annonce modifiée ✅" });
    }
  );
});

// DELETE
app.delete("/annonces/:id", (req, res) => {
  db.query(
    "DELETE FROM annonces WHERE id=?",
    [req.params.id],
    () => {
      res.json({ message: "Annonce supprimée ✅" });
    }
  );
});

// =======================
// 🎉 EVENTS
// =======================

// GET
app.get("/events", (req, res) => {
  db.query("SELECT * FROM events", (err, result) => {
    res.json(result);
  });
});

// ADD
app.post("/events", (req, res) => {
  const { name, date } = req.body;

  db.query(
    "INSERT INTO events (name, date) VALUES (?, ?)",
    [name, date],
    () => {
      res.json({ message: "Event ajouté ✅" });
    }
  );
});

// DELETE
app.delete("/events/:id", (req, res) => {
  db.query(
    "DELETE FROM events WHERE id=?",
    [req.params.id],
    () => {
      res.json({ message: "Event supprimé ✅" });
    }
  );
});

// =======================
// 📚 NOTES
// =======================
app.get("/notes/:id", (req, res) => {
  db.query(
    "SELECT * FROM notes WHERE student_id = ?",
    [req.params.id],
    (err, result) => {
      res.json(result);
    }
  );
});

app.post("/addNote", (req, res) => {
  const { student_id, course_id, note } = req.body;

  db.query(
    "INSERT INTO notes (student_id, course_id, note) VALUES (?, ?, ?)",
    [student_id, course_id, note],
    () => {
      res.json({ message: "Note ajoutée ✅" });
    }
  );
});

// =======================
// 📚 COURS
// =======================
app.get("/cours", (req, res) => {
  db.query("SELECT * FROM cours", (err, result) => {
    res.json(result);
  });
});

// =======================
// 🚀 SERVER
// =======================
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000 🚀");
});