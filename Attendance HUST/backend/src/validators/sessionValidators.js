const { z } = require("zod");

const createSessionSchema = z.object({
  className: z.string().min(2),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  radiusMeters: z.number().min(20).max(300),
  startsAt: z.string().datetime(),
  endsAt: z.string().datetime(),
  sessionCode: z.string().max(20).optional().default(""),
  requiredWifiSsid: z.string().max(100).optional().default("")
});

const markAttendanceSchema = z.object({
  sessionId: z.string().min(1),
  location: z.object({
    latitude: z.number().min(-90).max(90),
    longitude: z.number().min(-180).max(180),
    accuracyMeters: z.number().min(0).max(500).optional().nullable().default(null)
  }),
  deviceMeta: z.object({
    platform: z.string().optional().default(""),
    mockLocation: z.boolean().optional().default(false),
    wifiSsid: z.string().optional().default(""),
    integrityToken: z.string().optional().default(""),
    deviceId: z.string().optional().default(""),
    isEmulator: z.boolean().optional().default(false),
    isDeveloperMode: z.boolean().optional().default(false)
  }),
  sessionCode: z.string().optional().default(""),
  qrToken: z.string().optional().default(""),
  capturedAt: z.string().datetime().optional().default(() => new Date().toISOString())
});

module.exports = { createSessionSchema, markAttendanceSchema };
