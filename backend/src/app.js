const express = require("express");
const cors = require("cors");

const logger = require("./middleware/logger.middleware");
const errorHandler = require("./middleware/error.middleware");

const studentRoutes = require("./routes/student.route");
const teacherRoutes = require("./routes/teacher.route");
const app = express();

app.use(cors());
app.use(express.json());

// Logger Middleware
app.use(logger);

// Routes
app.use("/api/students", studentRoutes);
app.use("/api/teachers", teacherRoutes);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "School Management API Running",
  });
});

app.use(errorHandler);

module.exports = app;