const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },
    phone: {
      type: String,
      required: false,
      unique: false,
      trim: true
    },
    password: {
      type: String,
      required: true,
      minlength: [6, 'Password must be at least 6 characters'],
      match: [/(?=.*[A-Z])(?=.*\d)/, 'Password must contain at least one uppercase letter and one number']
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
