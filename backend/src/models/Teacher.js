const mongoose = require("mongoose");

const teacherSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  employeeNumber: { type: String, required: true, unique: true },
  subject: String
});

module.exports = mongoose.model("Teacher", teacherSchema);
