const User = require("../models/User");

const sendPushToStudents = async ({ title, body, data }) => {
  const students = await User.find({ role: "student", pushTokens: { $exists: true, $not: { $size: 0 } } }).lean();
  const messages = students.flatMap((student) =>
    (student.pushTokens || []).map((token) => ({
      to: token,
      sound: "default",
      title,
      body,
      data
    }))
  );

  if (!messages.length) {
    return { sent: 0 };
  }

  const response = await fetch("https://exp.host/--/api/v2/push/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(messages)
  });
  if (!response.ok) {
    return { sent: 0, warning: "Push provider rejected request" };
  }
  return { sent: messages.length };
};

module.exports = { sendPushToStudents };
