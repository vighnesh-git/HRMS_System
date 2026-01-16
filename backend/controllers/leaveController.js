const Leave = require("../models/Leave");

exports.applyLeave = async (req, res) => {
  try {
    const leave = await Leave.create({
      employee: req.user.id,
      ...req.body
    });

    res.status(201).json({
      message: "Leave applied successfully",
      status: leave.status
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Leave application failed" });
  }
};

exports.updateLeaveStatus = async (req, res) => {
  try {
    const leave = await Leave.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    if (!leave) {
      return res.status(404).json({ message: "Leave request not found" });
    }

    res.json({
      message: "Leave updated successfully",
      status: leave.status
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to update leave status" });
  }
};

exports.getAllLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find()
      .populate('employee', 'fullName email employeeId')
      .sort({ createdAt: -1 }); // newest first
    res.json(leaves);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch leave requests' });
  }
};