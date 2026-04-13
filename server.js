const express = require("express");
const cors = require("cors");

const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

// 🔐 LOGIN
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (email === "test@gmail.com" && password === "1234") {
    res.json({
      message: "Login successful ✅",
      role: "student" // 🔥 مهم للفرونت
    });
  } else {
    res.status(401).json({ message: "Invalid credentials ❌" });
  }
});

// 🆕 SIGNUP
app.post("/signup", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Champs manquants ❌" });
  }

  res.json({
    message: "User created ✅",
    user: { email }
  });
});

// 📢 GET ANNONCES
app.get("/annonces", (req, res) => {
  res.json([
    { id: 1, title: "Exam prochain", content: "Math exam lundi" },
    { id: 2, title: "Cours annulé", content: "Pas de cours aujourd'hui" }
  ]);
});

// ➕ ADD ANNONCE
app.post("/annonces", (req, res) => {
  const { title, content } = req.body;

  res.json({
    message: "Annonce ajoutée ✅",
    annonce: { title, content }
  });
});

// 🎉 GET EVENTS
app.get("/events", (req, res) => {
  res.json([
    { id: 1, name: "Hackathon", date: "2026-05-01" },
    { id: 2, name: "Conférence AI", date: "2026-06-10" }
  ]);
});

// ➕ ADD EVENT
app.post("/events", (req, res) => {
  const { name, date } = req.body;

  res.json({
    message: "Event ajouté ✅",
    event: { name, date }
  });
});

// 🚀 server (ديما في الآخر)
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
// test