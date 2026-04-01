const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema(
  {
    sessionId: { type: mongoose.Schema.Types.ObjectId, ref: "Session", required: true, index: true },
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    timestamp: { type: Date, default: Date.now, index: true },
    location: {
      latitude: { type: Number, required: true },
      longitude: { type: Number, required: true },
      accuracyMeters: { type: Number, default: null }
    },
    distanceMeters: { type: Number, required: true },
    deviceMeta: {
      platform: { type: String, default: "" },
      mockLocation: { type: Boolean, default: false },
      wifiSsid: { type: String, default: "" },
      integrityToken: { type: String, default: "" },
      deviceId: { type: String, default: "" },
      isEmulator: { type: Boolean, default: false },
      isDeveloperMode: { type: Boolean, default: false }
    },
    checkMethod: { type: String, enum: ["gps", "qr"], default: "gps" },
    riskScore: { type: Number, default: 0 },
    riskReasons: [{ type: String }]
  },
  { timestamps: true }
);

attendanceSchema.index({ sessionId: 1, studentId: 1 }, { unique: true });

module.exports = mongoose.model("Attendance", attendanceSchema);
