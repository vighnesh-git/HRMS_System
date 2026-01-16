const User = require("../models/User");
const bcrypt = require("bcryptjs");

exports.addEmployee = async (req, res) => {
  try {
    if (!req.body.password) {
      return res.status(400).json({ message: "Password required" });
    }

    const hashedPassword = await bcrypt.hash(req.body.password, 10);
    const user = await User.create({
      ...req.body,
      password: hashedPassword
    });

    res.status(201).json(user);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to add employee" });
  }
};

exports.getEmployees = async (req, res) => {
  try {
    const users = await User.find({ role: "Employee" });
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Unable to fetch employees" });
  }
};

exports.updateEmployee = async (req, res) => {
  try {
    const employeeId = req.params.id;
    const updateData = { ...req.body };

    // If password update then hash it
    if (updateData.password) {
      updateData.password = await bcrypt.hash(updateData.password, 10);
    }

    const updatedEmployee = await User.findByIdAndUpdate(
      employeeId,
      updateData,
      { new: true }
    );

    if (!updatedEmployee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json({
      message: "Employee updated successfully",
      employee: updatedEmployee
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to update employee" });
  }
};


exports.deleteEmployee = async (req, res) => {
  try {
    const deleted = await User.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Employee not found" });
    }
    res.json({ message: "Employee deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Delete failed" });
  }
};
