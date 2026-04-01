const express = require("express");
const { requireAuth } = require("../middleware/auth");
const { validateBody } = require("../middleware/validate");
const { syncUserSchema } = require("../validators/authValidators");
const { syncUserProfile } = require("../controllers/authController");

const router = express.Router();

router.post("/sync-profile", requireAuth, validateBody(syncUserSchema), syncUserProfile);

module.exports = router;
