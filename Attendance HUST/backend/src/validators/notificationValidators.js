const { z } = require("zod");

const pushTokenSchema = z.object({
  pushToken: z.string().min(10)
});

module.exports = { pushTokenSchema };
