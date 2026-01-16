const Attendance = require("../models/Attendance");

exports.markAttendance = async (req, res) => {
  try {
    const { date, status } = req.body;
    const employeeId = req.user.id;

    if (!date || !status) {
      return res.status(400).json({ message: "Date and status are required" });
    }

    const existing = await Attendance.findOne({ employee: employeeId, date });
    if (existing) {
      return res.status(409).json({
        message: "Attendance already marked for this date"
      });
    }

    const attendance = await Attendance.create({
      employee: employeeId,
      date,
      status
    });

    res.status(201).json({
      message: "Attendance marked successfully",
      status: attendance.status
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Unable to mark attendance" });
  }
};

exports.viewAttendance = async (req, res) => {
  try {
    const records = await Attendance.find()
      .populate("employee", "fullName email");

    res.json(records);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Unable to fetch attendance records" });
  }
};

exports.viewAttendanceByEmployee = async (req, res) => {
  try {
    const employeeId = req.params.employeeId;

    const records = await Attendance.find({ employee: employeeId })
      .populate("employee", "fullName email");

    if (records.length === 0) {
      return res.status(404).json({
        message: "No attendance records found for this employee"
      });
    }

    res.json(records);

  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Unable to fetch attendance by employee"
    });
  }
};

exports.viewAttendanceByDate = async (req, res) => {
  try {
    const date = req.query.date;

    if (!date) {
      return res.status(400).json({
        message: "Date query parameter is required"
      });
    }

    const records = await Attendance.find({ date })
      .populate("employee", "fullName email");

    if (records.length === 0) {
      return res.status(404).json({
        message: "No attendance records found for this date"
      });
    }

    res.json(records);

  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Unable to fetch attendance by date"
    });
  }
};
