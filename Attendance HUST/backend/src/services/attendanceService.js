const Attendance = require("../models/Attendance");
const Session = require("../models/Session");
const { calculateDistanceMeters } = require("../utils/haversine");
const { AppError } = require("../utils/errors");
const env = require("../config/env");
const { evaluateSpoofRisk } = require("./antiSpoofService");

const markAttendanceForStudent = async ({ user, sessionId, location, deviceMeta, sessionCode, qrToken, capturedAt }) => {
  const session = await Session.findById(sessionId);
  if (!session || !session.isActive) {
    throw new AppError("Attendance session is not active", 400);
  }

  const now = new Date();
  if (now < session.startsAt || now > session.endsAt) {
    throw new AppError("Attendance window is closed", 400);
  }

  const existing = await Attendance.findOne({ sessionId: session._id, studentId: user._id });
  if (existing) {
    throw new AppError("Attendance already marked for this session", 409);
  }

  if (session.sessionCode && session.sessionCode !== sessionCode) {
    throw new AppError("Invalid session code", 400);
  }

  if (session.requiredWifiSsid && session.requiredWifiSsid !== deviceMeta.wifiSsid) {
    throw new AppError("You are not connected to the required Wi-Fi", 400);
  }

  let checkMethod = "gps";
  let distanceMeters = calculateDistanceMeters(
    { latitude: session.location.latitude, longitude: session.location.longitude },
    { latitude: location.latitude, longitude: location.longitude }
  );

  // QR fallback permits attendance when lecturer-shared QR token is valid.
  if (distanceMeters > session.radiusMeters) {
    if (!qrToken || qrToken !== session.qrToken) {
      throw new AppError("You are not within the allowed location", 400);
    }
    checkMethod = "qr";
    distanceMeters = 0;
  }

  const previousAttendance = await Attendance.findOne({ studentId: user._id }).sort({ timestamp: -1 }).lean();
  const spoofEvaluation = evaluateSpoofRisk({
    env,
    location,
    deviceMeta,
    capturedAt,
    previousAttendance
  });
  if (spoofEvaluation.riskScore > env.maxSpoofRiskScore) {
    throw new AppError(
      `Attendance rejected by anti-spoof policy (${spoofEvaluation.reasons.join(", ") || "unknown_reason"})`,
      400
    );
  }

  const attendance = await Attendance.create({
    sessionId: session._id,
    studentId: user._id,
    location,
    distanceMeters,
    deviceMeta,
    checkMethod,
    riskScore: spoofEvaluation.riskScore,
    riskReasons: spoofEvaluation.reasons
  });

  return { attendance, session, distanceMeters };
};

module.exports = { markAttendanceForStudent };
