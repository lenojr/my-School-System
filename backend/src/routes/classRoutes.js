const express = require("express");
const {
  getClasses,
  createClass,
  deleteClass,
} = require("../controllers/classController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", authMiddleware, getClasses);
router.post("/", authMiddleware, createClass);
router.delete("/:id", authMiddleware, deleteClass);

module.exports = router;
