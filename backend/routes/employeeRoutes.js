const express = require("express");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const controller = require("../controllers/employeeController");

const router = express.Router();

router.post("/", auth, role("Admin"), controller.addEmployee);
router.get("/", auth, role("Admin"), controller.getEmployees);
router.put("/:id", auth, role("Admin"), controller.updateEmployee);
router.delete("/:id", auth, role("Admin"), controller.deleteEmployee);

module.exports = router;
