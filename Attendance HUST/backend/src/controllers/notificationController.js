const User = require("../models/User");

const registerPushToken = async (req, res) => {
  const { pushToken } = req.validatedBody;
  await User.updateOne({ _id: req.user._id }, { $addToSet: { pushTokens: pushToken } });
  return res.json({ message: "Push token registered" });
};

module.exports = { registerPushToken };
