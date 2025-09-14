const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
const port = 4000;

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",  
  database: "demo1",
});

db.connect((err) => {
  if (err) {
    console.error("DB connection error:", err);
    return;
  }
  console.log("MySQL Connected");
});

// GET all students
app.get("/students", (req, res) => {
  db.query("SELECT * FROM students", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// POST add student
app.post("/students", (req, res) => {
  const { name, mobile, age, skill } = req.body;
  db.query(
    "INSERT INTO students (name, mobile, age, skill) VALUES (?, ?, ?, ?)",
    [name, mobile, age, skill],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: result.insertId, name, mobile, age, skill });
    }
  );
});

// PUT update student
app.put("/students/:id", (req, res) => {
  const { id } = req.params;
  const { name, mobile, age, skill } = req.body;
  db.query(
    "UPDATE students SET name=?, mobile=?, age=?, skill=? WHERE id=?",
    [name, mobile, age, skill, id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id, name, mobile, age, skill });
    }
  );
});

// DELETE student
app.delete("/students/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM students WHERE id=?", [id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id });
  });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
