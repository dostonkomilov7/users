const path = require("node:path");
const CLASSES_PATH = path.join(process.cwd(), "data", "classes.json");
const { readFileCustom, writeFileCustom } = require("../helpers/fs");

exports.getAllClasses = (req, res) => {
  const data = readFileCustom(CLASSES_PATH);
  
  res.send({
    success: true,
    data,
  });
};
exports.getClassWithStudents = (req, res) => {
  const STUDENTS_PATH = path.join(process.cwd(), "data", "students.json");

  let data = readFileCustom(CLASSES_PATH);
  const students_data = readFileCustom(STUDENTS_PATH);
  const id = req.params.id

  const foundedClass = data.find((el) => el.id == id);
  const selection = students_data.filter(el => el.class_id == foundedClass.id);
  
  res.send({
    success: true,
    data: {
      ...foundedClass,
      students: selection
    }
  });
};

exports.createClass = (req, res) => {
  const { name, floor, size } = req.body;

  const data = readFileCustom(CLASSES_PATH);

  const lastAddedClass = data.sort((a, b) => a.id - b.id)?.at(-1);

  const newClass = {
    id: (lastAddedClass?.id || 0) + 1,
    name,
    floor,
    size,
  };

  data.push(newClass);

  writeFileCustom(CLASSES_PATH, data);

  res.send({
    success: true,
    message: "created",
  });
};
exports.updateClass = (req, res) => {
  const { name, floor, size } = req.body;
  const id = req.params.id

  if(!name || !floor || !size){
    res.send({
      success: false,
      message: "Fields are not detailed"
    })
  }

  const data = readFileCustom(CLASSES_PATH);

  const original = data.find((el) => el.id == id);

  const updatedClass = {
    id: original.id,
    name: name || original.name,
    floor: floor || original.floor,
    size: size || original.size,
  };

  data.splice(Number(id) -1, 1, updatedClass);

  writeFileCustom(CLASSES_PATH, data);

  res.send({
    success: true,
    message: "updated",
  });
};
exports.deleteClass = (req, res) => {
  const id = req.params.id
  let data = readFileCustom(CLASSES_PATH);

  if(Number(id) > data.length){
    res.send({
      success: false,
      message: "ID is not found"
    })
  }


  data = data.filter((el) => el.id != id);
  writeFileCustom(CLASSES_PATH, data);

  res.send({
    success: true,
    message: "deleted",
  });
};
