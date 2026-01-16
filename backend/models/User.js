const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  employeeId: String,
  fullName: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, enum: ["Admin", "Employee"], default: "Employee" },
  department: String,
  salary: Number,
  joiningDate: Date,
  status: { type: String, default: "Active" }
});

module.exports = mongoose.model("User", userSchema);
