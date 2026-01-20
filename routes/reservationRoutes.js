///// routes/reservationRoutes.js 
const express = require("express"); 
const router = express.Router(); 
const reservationController = require("../controllers/reservationController"); 
router.post("/ajouter", reservationController.ajouterReservation); 
router.get("/", reservationController.listerReservations); 
module.exports = router;