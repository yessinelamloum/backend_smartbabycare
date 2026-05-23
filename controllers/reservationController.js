// controllers/reservationController.js
const Reservation = require("../models/Reservation");

// Créer une réservation
exports.createReservation = async (req, res) => {
  try {
    const nouvelReservation = new Reservation(req.body);
    await nouvelReservation.save();
    res.status(201).json(nouvelReservation);
  } catch (err) {
    res.status(400).json({ message: "Erreur d'ajout", error: err.message });
  }
};

// Récupérer toutes les réservations
exports.listerReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find();
    res.json(reservations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CONFIRMER une réservation
exports.confirmReservation = async (req, res) => {
  try {
    const reservationId = req.params.id;

    const reservation = await Reservation.findById(reservationId);
    if (!reservation) {
      return res.status(404).json({ message: "Réservation introuvable" });
    }

    if (reservation.status === "annulée") {
      return res.status(400).json({
        message: "Impossible de confirmer une réservation annulée",
      });
    }
    reservation.status = "confirmée";
    await reservation.save();

    res.status(200).json({
      message: "Réservation confirmée",
      reservation,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ANNULER une réservation
exports.cancelReservation = async (req, res) => {
  try {
    const reservationId = req.params.id;

    const reservation = await Reservation.findById(reservationId);
    if (!reservation) {
      return res.status(404).json({ message: "Réservation introuvable" });
    }

    if (reservation.status === "confirmée") {
      // règle métier (optionnelle)
      return res.status(400).json({
        message: "Une réservation confirmée ne peut pas être annulée",
      });
    }

    reservation.status = "annulée";
    await reservation.save();

    res.status(200).json({
      message: "Réservation annulée",
      reservation,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Récupérer réservations du babysitter connecté
exports.getMyReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find({
      babySitter: req.user.id,
    })

      .populate("parent", "name email")
      .sort({ createdAt: -1 });

    res.json(reservations);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


exports.getParentReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find({
      parent: req.user.id,
    })
      .populate("babySitter", "name image email")
      .sort({ createdAt: -1 });

    res.json(reservations);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};
