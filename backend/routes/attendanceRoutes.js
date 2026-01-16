const express = require("express");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const controller = require("../controllers/attendanceController");

const router = express.Router();

router.post("/", auth, controller.markAttendance);

router.get("/", auth, controller.viewAttendance);
router.get("/employee/:employeeId", auth, role("Admin"), controller.viewAttendanceByEmployee);
router.get("/date", auth, role("Admin"), controller.viewAttendanceByDate);

module.exports = router;
