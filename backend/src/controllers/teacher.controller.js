const teacherService = require("../services/teacher.service");

// GET ALL
const getAllTeachers = async (req, res) => {
  try {
    const teachers =
      await teacherService.getAllTeachers();

    res.status(200).json({
      success: true,
      data: teachers,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET BY ID
const getTeacherById = async (req, res) => {
  try {
    const teacher =
      await teacherService.getTeacherById(
        req.params.id
      );

    res.status(200).json({
      success: true,
      data: teacher,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const createTeacher = async (req, res) => {
  try {
    const {
      full_name,
      sex,
      subject,
      email,
      status,
    } = req.body;

    const result =
      await teacherService.createTeacher(
        full_name,
        sex,
        subject,
        email,
        status
      );

    res.status(201).json({
      success: true,
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updateTeacher = async (req, res) => {
  try {
    const {
      full_name,
      sex,
      subject,
      email,
      status,
    } = req.body;

    const result =
      await teacherService.updateTeacher(
        req.params.id,
        full_name,
        sex,
        subject,
        email,
        status
      );

    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const deleteTeacher = async (req, res) => {
  try {
    const id = req.params.id;

    const result = await teacherService.deleteTeacher(id);

    res.status(200).json({
      success: true,
      message: "Teacher deleted successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getAllTeachers,
  getTeacherById,
  createTeacher,
  updateTeacher,
  deleteTeacher,
};