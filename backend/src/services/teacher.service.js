const Teacher = require("../models/teacher.model");

const getAllTeachers = async () => {
  return await Teacher.getAllTeachers();
};

const getTeacherById = async (id) => {
  return await Teacher.getTeacherById(id);
};

const createTeacher = async (
  full_name,
  sex,
  subject,
  email,
  status
) => {
  return await Teacher.createTeacher(
    full_name,
    sex,
    subject,
    email,
    status
  );
};

const updateTeacher = async (
  id,
  full_name,
  sex,
  subject,
  email,
  status
) => {
  return await Teacher.updateTeacher(
    id,
    full_name,
    sex,
    subject,
    email,
    status
  );
};

const deleteTeacher = async (id) => {
  return await Teacher.deleteTeacher(id);
};

module.exports = {
  getAllTeachers,
  getTeacherById,
  createTeacher,
  updateTeacher,
  deleteTeacher,
};