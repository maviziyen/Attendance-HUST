const express = require("express");
const { requireAuth, requireRole } = require("../middleware/auth");
const { validateBody } = require("../middleware/validate");
const { createSessionSchema } = require("../validators/sessionValidators");
const { createSession, getActiveSessions, getMySessions } = require("../controllers/sessionController");

const router = express.Router();

router.post("/create-session", requireAuth, requireRole("lecturer", "admin"), validateBody(createSessionSchema), createSession);
router.get("/sessions/active", requireAuth, getActiveSessions);
router.get("/sessions/mine", requireAuth, requireRole("lecturer", "admin"), getMySessions);

module.exports = router;
