// models/Reservation.js
const mongoose = require("mongoose");

const reservationSchema = new mongoose.Schema(
  {
    parent: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    babySitter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    service: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Service",
    },

    date: { type: Date, required: true },
    startTime: {type :String, required: true},
    endTime: {type :String, required: true},
    childrenDetails: [String],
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
