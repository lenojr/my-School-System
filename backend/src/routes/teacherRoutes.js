const express = require("express");
const {
  getTeachers,
  createTeacher,
  deleteTeacher,
} = require("../controllers/teacherController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", authMiddleware, getTeachers);
router.post("/", authMiddleware, createTeacher);
router.delete("/:id", authMiddleware, deleteTeacher);

module.exports = router;
