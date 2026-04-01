const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    firebaseUid: { type: String, required: true, unique: true, index: true },
    email: { type: String, required: true, unique: true, index: true },
    fullName: { type: String, required: true },
    role: { type: String, enum: ["student", "lecturer", "admin"], default: "student", index: true },
    studentId: { type: String, default: "" },
    department: { type: String, default: "" },
    pushTokens: [{ type: String }]
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
