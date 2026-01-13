const mongoose = require("mongoose");

const classSchema = new mongoose.Schema({
  className: { type: String, required: true },
  classTeacher: String
});

module.exports = mongoose.model("Class", classSchema);
