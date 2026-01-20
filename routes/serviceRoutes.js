///// routes/serviceRoutes.js 
const express = require("express"); 
const router = express.Router(); 
const serviceController = require("../controllers/serviceController"); 
router.post("/ajouter", serviceController.ajouterService); 
router.get("/", serviceController.listerServices); 
module.exports = router;