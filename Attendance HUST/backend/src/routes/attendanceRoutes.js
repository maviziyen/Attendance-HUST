const express = require("express");
const { requireAuth, requireRole } = require("../middleware/auth");
const { validateBody } = require("../middleware/validate");
const { markAttendanceSchema } = require("../validators/sessionValidators");
const {
  markAttendance,
  getAttendanceBySession,
  exportAttendanceCsv
} = require("../controllers/attendanceController");

const router = express.Router();

router.post("/mark-attendance", requireAuth, validateBody(markAttendanceSchema), markAttendance);
router.get("/attendance/:sessionId", requireAuth, requireRole("lecturer", "admin"), getAttendanceBySession);
router.get("/attendance/:sessionId/export.csv", requireAuth, requireRole("lecturer", "admin"), exportAttendanceCsv);

module.exports = router;
