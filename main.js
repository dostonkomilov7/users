const express = require("express");
const { createClass, getAllClasses, deleteClass, updateClass, getClassWithStudents } = require("./controllers/classes.controller");
const { getAllStudents, createStudent, updateStudent, deleteStudent } = require("./controllers/students.controller");

const app = express();

app.use(express.json())

app.get("/classes", getAllClasses);
app.get("/class-with-students/:id", getClassWithStudents);
app.post("/classes", createClass);
app.put("/classes/:id", updateClass);
app.delete("/classes/:id", deleteClass);

app.get("/classes", getAllStudents);
app.post("/classes", createStudent);
app.put("/classes/:id", updateStudent);
app.delete("/classes/:id", deleteStudent);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`listening on ${PORT}`);
});
