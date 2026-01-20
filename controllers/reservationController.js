 
// controllers/reservationController.js 
const Reservation = require("../models/Reservation"); 
 
// Ajouter une réservation  
exports.ajouterReservation = async (req, res) => { 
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