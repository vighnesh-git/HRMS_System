const express = require("express");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const controller = require("../controllers/leaveController");

const router = express.Router();

router.post("/", auth, controller.applyLeave);
router.put("/:id", auth, role("Admin"), controller.updateLeaveStatus);
router.get('/', auth, role('Admin'), controller.getAllLeaves);

module.exports = router;
