const express = require("express");
const { requireAuth, requireRole } = require("../middleware/auth");
const { validateBody } = require("../middleware/validate");
const { registerPushToken } = require("../controllers/notificationController");
const { pushTokenSchema } = require("../validators/notificationValidators");

const router = express.Router();

router.post("/notifications/register-token", requireAuth, requireRole("student"), validateBody(pushTokenSchema), registerPushToken);

module.exports = router;
