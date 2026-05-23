// models/Service.js
const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema(
  {
    name: String,
    description: String,
    basePrice: Number,
    category: String,

    babysitter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // ou "BabySitter"
      required: true,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Service", serviceSchema);
