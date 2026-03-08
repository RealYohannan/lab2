require("dotenv").config();
const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

/* REGISTER */

app.post("/register", (req, res) => {

  const { name, email, password } = req.body;

  const sql = "INSERT INTO users(name,email,password) VALUES(?,?,?)";

  db.query(sql, [name, email, password], (err, result) => {

    if (err) {
      return res.status(500).json({ error: "Registration failed" });
    }

    res.json({ message: "User registered successfully" });

  });

});


/* LOGIN */

app.post("/login", (req, res) => {

  const { email, password } = req.body;

  const sql = "SELECT * FROM users WHERE email=? AND password=?";

  db.query(sql, [email, password], (err, result) => {

    if (err) {
      return res.status(500).json({ error: "Server error" });
    }

    if (result.length > 0) {
      res.json({ success: true, user: result[0] });
    } else {
      res.json({ success: false, message: "Invalid credentials" });
    }

  });

});


/* GET EMPLOYEES */

app.get("/emp", (req, res) => {

  db.query("SELECT * FROM students", (err, result) => {

    if (err) {
      res.status(500).json({ error: "Database error" });
    } else {
      res.json(result);
    }

  });

});


/* ADD EMPLOYEE */

app.post("/emp", (req, res) => {

  const { name, email, department } = req.body;

  const sql =
    "INSERT INTO students(name,email,department) VALUES(?,?,?)";

  db.query(sql, [name, email, department], (err, result) => {

    if (err) {
      res.status(500).json({ error: "Insert failed" });
    } else {
      res.json({ message: "Employee added successfully" });
    }

  });

});


app.listen(process.env.PORT, () => {
  console.log("Server running on port " + process.env.PORT);
});