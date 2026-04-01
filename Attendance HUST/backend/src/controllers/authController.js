const User = require("../models/User");
const env = require("../config/env");

const syncUserProfile = async (req, res) => {
  const { fullName, role, studentId, department, lecturerInviteCode } = req.validatedBody;
  const firebaseUid = req.firebaseUser.uid;
  const email = req.firebaseUser.email || "";

  let finalRole = role;
  if (role === "lecturer" && env.lecturerInviteCode && lecturerInviteCode !== env.lecturerInviteCode) {
    return res.status(403).json({ message: "Invalid lecturer invite code" });
  }
  if (role === "lecturer" && !env.lecturerInviteCode) {
    finalRole = "student";
  }

  const user = await User.findOneAndUpdate(
    { firebaseUid },
    { firebaseUid, email, fullName, role: finalRole, studentId, department },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  return res.json({ message: "Profile synced", user });
};

module.exports = { syncUserProfile };
