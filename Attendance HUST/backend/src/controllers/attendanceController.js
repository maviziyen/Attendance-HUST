const Attendance = require("../models/Attendance");
const Session = require("../models/Session");
const { markAttendanceForStudent } = require("../services/attendanceService");

const markAttendance = async (req, res) => {
  if (req.user.role !== "student") {
    return res.status(403).json({ message: "Only students can mark attendance" });
  }

  const { sessionId, location, deviceMeta, sessionCode, qrToken, capturedAt } = req.validatedBody;
  const result = await markAttendanceForStudent({
    user: req.user,
    sessionId,
    location,
    deviceMeta,
    sessionCode,
    qrToken,
    capturedAt
  });

  return res.status(201).json({
    message: "Attendance marked successfully",
    attendanceId: result.attendance._id,
    distanceMeters: Number(result.distanceMeters.toFixed(2)),
    checkMethod: result.attendance.checkMethod,
    riskScore: result.attendance.riskScore,
    riskReasons: result.attendance.riskReasons || []
  });
};

const getAttendanceBySession = async (req, res) => {
  const { sessionId } = req.params;
  const session = await Session.findById(sessionId);
  if (!session) {
    return res.status(404).json({ message: "Session not found" });
  }
  if (String(session.lecturerId) !== String(req.user._id) && req.user.role !== "admin") {
    return res.status(403).json({ message: "Not allowed to view this session" });
  }

  const records = await Attendance.find({ sessionId })
    .populate("studentId", "fullName email studentId department")
    .sort({ timestamp: 1 });
  return res.json({ session, records });
};

const exportAttendanceCsv = async (req, res) => {
  const { sessionId } = req.params;
  const session = await Session.findById(sessionId);
  if (!session) {
    return res.status(404).json({ message: "Session not found" });
  }
  if (String(session.lecturerId) !== String(req.user._id) && req.user.role !== "admin") {
    return res.status(403).json({ message: "Not allowed to export this session" });
  }

  const records = await Attendance.find({ sessionId })
    .populate("studentId", "fullName email studentId")
    .sort({ timestamp: 1 })
    .lean();

  const rows = [
    ["Full Name", "Email", "Student ID", "Timestamp", "Latitude", "Longitude", "Distance(m)", "Method", "RiskScore"].join(",")
  ];
  records.forEach((item) => {
    rows.push(
      [
        item.studentId?.fullName || "",
        item.studentId?.email || "",
        item.studentId?.studentId || "",
        new Date(item.timestamp).toISOString(),
        item.location.latitude,
        item.location.longitude,
        item.distanceMeters,
        item.checkMethod || "gps",
        item.riskScore ?? 0
      ].join(",")
    );
  });

  res.setHeader("Content-Type", "text/csv");
  res.setHeader("Content-Disposition", `attachment; filename="attendance-${sessionId}.csv"`);
  return res.send(rows.join("\n"));
};

module.exports = { markAttendance, getAttendanceBySession, exportAttendanceCsv };
