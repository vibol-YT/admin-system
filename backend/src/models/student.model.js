const db = require("../config/db");

// Get All Students
const getAllStudents = async () => {
  const [rows] = await db.query(
    "SELECT * FROM students ORDER BY id_student ASC"
  );
  return rows;
};

// Get Student By ID
const getStudentById = async (id) => {
  const [rows] = await db.query(
    "SELECT * FROM students WHERE id_student = ?",
    [id]
  );

  return rows[0];
};

// Create Student
const createStudent = async (
  full_name,
  sex,
  status
) => {
  const [result] = await db.query(
    `INSERT INTO students
    (full_name, sex, status)
    VALUES (?, ?, ?)`,
    [full_name, sex, status]
  );

  return result;
};

// Update Student
const updateStudent = async (
  id,
  full_name,
  sex,
  status
) => {
  const [result] = await db.query(
    `UPDATE students
     SET full_name = ?,
         sex = ?,
         status = ?
     WHERE id_student = ?`,
    [full_name, sex, status, id]
  );

  return result;
};

// Delete Student
const deleteStudent = async (id) => {
  const [result] = await db.query(
    "DELETE FROM students WHERE id_student = ?",
    [id]
  );

  return result;
};

module.exports = {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
};