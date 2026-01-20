 
// controllers/serviceController.js 
const Service = require("../models/Service"); 
 
// Ajouter un service 
exports.ajouterService = async (req, res) => { 
  try { 
    const nouvelService = new Service(req.body); 
    await nouvelService.save(); 
    res.status(201).json(nouvelService); 
  } catch (err) { 
    res.status(400).json({ message: "Erreur d'ajout", error: err.message }); 
  } 
}; 
 
// Récupérer tous les services
exports.listerServices = async (req, res) => { 
  try { 
    const services = await Service.find(); 
    res.json(services); 
  } catch (err) { 
    res.status(500).json({ error: err.message }); 
  } 
};