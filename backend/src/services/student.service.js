const Student = require("../models/student.model");

// Get All Students
const getAllStudents = async () => {
  return await Student.getAllStudents();
};

// Get Student By ID
const getStudentById = async (id) => {
  return await Student.getStudentById(id);
};

// Create Student
const createStudent = async (
  full_name,
  sex,
  status
) => {
  return await Student.createStudent(
    full_name,
    sex,
    status
  );
};

// Update Student
const updateStudent = async (
  id,
  full_name,
  sex,
  status
) => {
  return await Student.updateStudent(
    id,
    full_name,
    sex,
    status
  );
};

// Delete Student
const deleteStudent = async (id) => {
  return await Student.deleteStudent(id);
};

module.exports = {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
};