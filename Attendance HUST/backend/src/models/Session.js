const mongoose = require("mongoose");
const crypto = require("crypto");

const sessionSchema = new mongoose.Schema(
  {
    className: { type: String, required: true },
    lecturerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    location: {
      latitude: { type: Number, required: true },
      longitude: { type: Number, required: true }
    },
    radiusMeters: { type: Number, required: true, min: 1, max: 1000 },
    startsAt: { type: Date, required: true, index: true },
    endsAt: { type: Date, required: true, index: true },
    sessionCode: { type: String, default: "" },
    qrToken: { type: String, default: () => crypto.randomBytes(10).toString("hex") },
    requiredWifiSsid: { type: String, default: "" },
    isActive: { type: Boolean, default: true, index: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Session", sessionSchema);
