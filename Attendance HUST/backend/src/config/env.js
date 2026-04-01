const dotenv = require("dotenv");

dotenv.config();

const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI;

const required = ["FIREBASE_PROJECT_ID", "FIREBASE_CLIENT_EMAIL", "FIREBASE_PRIVATE_KEY"];
if (!mongoUri) {
  throw new Error("Missing required environment variable: MONGODB_URI (or MONGO_URI)");
}

required.forEach((key) => {
  if (!process.env[key]) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
});

module.exports = {
  port: process.env.PORT || 5000,
  mongoUri,
  allowedOrigin: process.env.ALLOWED_ORIGIN || "*",
  firebase: {
    projectId: process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, "\n")
  },
  lecturerInviteCode: process.env.LECTURER_INVITE_CODE || "",
  requiredWifiSsid: process.env.REQUIRED_WIFI_SSID || "",
  maxGpsAccuracyMeters: Number(process.env.MAX_GPS_ACCURACY_METERS || 100),
  maxLocationAgeSeconds: Number(process.env.MAX_LOCATION_AGE_SECONDS || 30),
  maxSpoofRiskScore: Number(process.env.MAX_SPOOF_RISK_SCORE || 70),
  maxTravelSpeedMps: Number(process.env.MAX_TRAVEL_SPEED_MPS || 70),
  minTravelIntervalSeconds: Number(process.env.MIN_TRAVEL_INTERVAL_SECONDS || 600)
};
