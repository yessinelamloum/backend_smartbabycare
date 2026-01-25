///// routes/reservationRoutes.js 
const express = require("express"); 
const router = express.Router(); 
const reservationController = require("../controllers/reservationController"); 
router.post("/ajouter", reservationController.ajouterReservation); 
router.get("/", reservationController.listerReservations); 

router.patch("/:id/confirm", /*protect,*/ reservationController.confirmReservation);
router.patch("/:id/cancel", /*protect,*/reservationController.cancelReservation);


module.exports = router;