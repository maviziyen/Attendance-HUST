const Session = require("../models/Session");
const { sendPushToStudents } = require("../services/pushService");

const createSession = async (req, res) => {
  const { className, latitude, longitude, radiusMeters, startsAt, endsAt, sessionCode, requiredWifiSsid } =
    req.validatedBody;

  const startTime = new Date(startsAt);
  const endTime = new Date(endsAt);
  if (endTime <= startTime) {
    return res.status(400).json({ message: "End time must be after start time" });
  }

  const session = await Session.create({
    className,
    lecturerId: req.user._id,
    location: { latitude, longitude },
    radiusMeters,
    startsAt: startTime,
    endsAt: endTime,
    sessionCode,
    requiredWifiSsid
  });

  const pushResult = await sendPushToStudents({
    title: "Attendance Open",
    body: `${className} attendance is now open.`,
    data: { sessionId: String(session._id) }
  });

  return res.status(201).json({
    message: "Session created",
    session,
    qrPayload: JSON.stringify({ sessionId: String(session._id), qrToken: session.qrToken }),
    pushResult
  });
};

const getActiveSessions = async (req, res) => {
  const now = new Date();
  const sessions = await Session.find({
    isActive: true,
    startsAt: { $lte: now },
    endsAt: { $gte: now }
  })
    .sort({ startsAt: -1 })
    .lean();

  return res.json({ sessions });
};

const getMySessions = async (req, res) => {
  const filter =
    req.user.role === "admin"
      ? {}
      : {
          lecturerId: req.user._id
        };
  const sessions = await Session.find(filter).sort({ createdAt: -1 }).lean();
  return res.json({ sessions });
};

module.exports = { createSession, getActiveSessions, getMySessions };
