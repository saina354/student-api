import express from "express";
import cors from "cors";
import fs from "fs";

const app = express();
app.use(cors());
app.use(express.json());

const DATA_FILE = "./students.json";

// Helper: read students
const readStudents = () => {
  const data = fs.readFileSync(DATA_FILE, "utf-8");
  return JSON.parse(data);
};

// Helper: write students
const writeStudents = (students) => {
  fs.writeFileSync(DATA_FILE, JSON.stringify(students, null, 2));
};

// GET all students
app.get("/students", (req, res) => {
  const students = readStudents();
  res.json(students);
});

// POST new student
app.post("/students", (req, res) => {
  const { name, age, grade } = req.body;
  const students = readStudents();
  const id = students.length ? students[students.length - 1].id + 1 : 1;
  const newStudent = { id, name, age, grade };
  students.push(newStudent);
  writeStudents(students);
  res.status(201).json(newStudent);
});

// DELETE student by ID
app.delete("/students/:id", (req, res) => {
  const id = parseInt(req.params.id);
  let students = readStudents();
  students = students.filter(student => student.id !== id);
  writeStudents(students);
  res.json({ message: "Student deleted" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
