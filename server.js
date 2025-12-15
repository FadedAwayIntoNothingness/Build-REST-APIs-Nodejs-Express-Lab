const express = require('express');
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 3000;

// Sample Data
const students = require('./students.json');
console.log(students.length); // Log the number of students

// Display raw student data
app.get('/', (req, res) => {
    res.send(students);
});

// 1: Get all students
// Endpoint: GET /students
app.get('/students', (req, res) => {
    res.json(students);
});

// 2: Get student by ID
// Endpoint: GET /students/:id
app.get('/students/:id', (req, res) => {
    const studentId = req.params.id;
    const student = students.find(s => s.id == studentId);
    if (student) {
        res.json(student);
    } else {
        res.status(404).json({ error: "Student not found" });
    }
});

// 3: Create new entry
// Endpoint: POST /students
app.post('/students', (req, res) => {
    const newStudent = req.body;
    newStudent.id = students.length ? students[students.length - 1].id + 1 : 1; // Assign new ID
    students.push(newStudent);
    res.status(201).json(newStudent);
});

// 4: Update existing entry
// Endpoint: PUT /students/:id
app.put('/students/:id', (req, res) => {
    const studentId = req.params.id;
    const studentIndex = students.findIndex(s => s.id == studentId);
    if (studentIndex !== -1) {
        students[studentIndex] = { ...students[studentIndex], ...req.body };
        res.json(students[studentIndex]);
    } else {
        res.status(404).json({ error: "Student not found" });
    }
});

// 5: Delete entry
// Endpoint: DELETE /students/:id
app.delete('/students/:id', (req, res) => {
    const studentId = req.params.id;
    const studentIndex = students.findIndex(s => s.id == studentId);
    if (studentIndex !== -1) {
        students.splice(studentIndex, 1);
        res.json({ message: "Student deleted successfully" });
    } else {
        res.status(404).json({ error: "Student not found" });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT} at http://localhost:${PORT}`);
});