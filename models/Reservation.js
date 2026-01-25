// models/Reservation.js
const mongoose = require("mongoose");

const reservationSchema = new mongoose.Schema(
  {
    date: Date,
    startTime: String,
    endTime: String,
    status: {
      type: String,
      enum: ["en_attente", "confirmée", "annulée"],
      default: "en_attente",
    },
    totalPrice: Number,
  },
  { timestamps: true },
);

module.exports = mongoose.model("Reservation", reservationSchema);
