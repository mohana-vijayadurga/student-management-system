const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let students = [];

// Get students
app.get("/students", (req, res) => {
  res.json(students);
});

// Add student
app.post("/students", (req, res) => {
  students.push(req.body);
  res.json({ message: "Student Added" });
});

app.listen(5000, () => {
  console.log("Server Running on Port 5000");
});