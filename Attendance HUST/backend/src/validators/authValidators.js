const { z } = require("zod");

const syncUserSchema = z.object({
  fullName: z.string().min(2),
  role: z.enum(["student", "lecturer"]).default("student"),
  studentId: z.string().optional().default(""),
  department: z.string().optional().default(""),
  lecturerInviteCode: z.string().optional().default("")
});

module.exports = { syncUserSchema };
