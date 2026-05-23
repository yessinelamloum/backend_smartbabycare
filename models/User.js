// models/User.js
const mongoose = require("mongoose");
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ["admin", "client", "babysitter"],
      default: "client",
    },
    image: String,
    adress: String,
    bio: String,
    telephone: Number,
    rating: Number,
    skills: [String],
    availability: {
      type: [Boolean], // 👈 TABLEAU
    },
    services: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Service",
      },
    ],
  },
  { timestamps: true },
);
module.exports = mongoose.model("User", userSchema);
