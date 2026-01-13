const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  admissionNumber: { type: String, required: true, unique: true },
  className: String,
  guardianName: String
});

module.exports = mongoose.model("Student", studentSchema);
