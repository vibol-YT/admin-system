const db = require("../config/db");

// GET ALL
const getAllTeachers = async () => {
  const [rows] = await db.query(
    "SELECT * FROM teachers ORDER BY id_teacher ASC"
  );
  return rows;
};

// GET BY ID
const getTeacherById = async (id) => {
  const [rows] = await db.query(
    "SELECT * FROM teachers WHERE id_teacher = ?",
    [id]
  );

  return rows[0];
};

// CREATE
const createTeacher = async (
  full_name,
  sex,
  subject,
  email,
  status
) => {
  const [result] = await db.query(
    `
    INSERT INTO teachers
    (
      full_name,
      sex,
      subject,
      email,
      status
    )
    VALUES (?, ?, ?, ?, ?)
    `,
    [
      full_name,
      sex,
      subject,
      email,
      status,
    ]
  );

  return result;
};

// UPDATE
const updateTeacher = async (
  id,
  full_name,
  sex,
  subject,
  email,
  status
) => {
  const [result] = await db.query(
    `
    UPDATE teachers
    SET
      full_name = ?,
      sex = ?,
      subject = ?,
      email = ?,
      status = ?
    WHERE id_teacher = ?
    `,
    [
      full_name,
      sex,
      subject,
      email,
      status,
      id,
    ]
  );

  return result;
};

// DELETE
const deleteTeacher = async (id) => {
  const [result] = await db.query(
    "DELETE FROM teachers WHERE id_teacher = ?",
    [id]
  );

  return result;
};

module.exports = {
  getAllTeachers,
  getTeacherById,
  createTeacher,
  updateTeacher,
  deleteTeacher,
};