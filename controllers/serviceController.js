// controllers/serviceController.js
const Service = require("../models/Service");
const User = require("../models/User");

// Créer un service
exports.createService = async (req, res) => {
  try {

    const { name, description, basePrice, category } = req.body;

    // 🔥 utilisateur connecté automatiquement
    const user = await User.findById(req.user.id);

    // Vérification
    if (!user || user.role !== "babysitter") {
      return res.status(400).json({
        message: "Babysitter invalide",
      });
    }

    // Création service
    const service = await Service.create({
      name,
      description,
      basePrice,
      category,

      // 🔥 AUTOMATIQUE
      babysitter: req.user.id,
    });

    // Ajouter service au user
    user.services.push(service._id);

    await user.save();

    res.status(201).json(service);

  } catch (error) {

    console.error("Erreur backend :", error);

    res.status(500).json({
      message: error.message,
    });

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


// Update Service (kol wehed ynajem ybadel hajet fy service mel les services mte3ou)
exports.updateService = async (req, res) => {
    
  try {
    const serviceId = req.params.id;
    const userId = req.user.id;
    const userRole = req.user.role;

       // 1️⃣ Vérifier rôle
    if (userRole !== "babysitter") {
      return res
        .status(403)
        .json({ message: "Seul un babysitter peut modifier un service" });
    }

       // 2️⃣ Trouver le service
    const service = await Service.findById(serviceId);
    if (!service) {
      return res.status(404).json({ message: "Service introuvable" });
    }

       // 3️⃣ Vérifier propriété
    if (service.babysitter.toString() !== userId) {
      return res
        .status(403)
        .json({ message: "Vous ne pouvez modifier que vos propres services" });
    }

       // 4️⃣ Champs modifiables
    service.name = req.body.name ?? service.name;
    service.description = req.body.description ?? service.description;
    service.basePrice = req.body.basePrice ?? service.basePrice;
 service.category = req.body.category ?? service.category;
    await service.save();

    res.json({
      message: "Service mis à jour avec succès",
      service,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// DELETE SERVICE
exports.deleteService = async (req, res) => {
  try {
    const serviceId = req.params.id;
    const userId = req.user.id;
    const userRole = req.user.role;

    // 1️⃣ Vérifier rôle
    if (userRole !== "babysitter") {
      return res
        .status(403)
        .json({ message: "Seul un babysitter peut supprimer un service" });
    }

    // 2️⃣ Trouver le service
    const service = await Service.findById(serviceId);
    if (!service) {
      return res.status(404).json({ message: "Service introuvable" });
    }

    // 3️⃣ Vérifier propriété
    if (service.babysitter.toString() !== userId) {
      return res
        .status(403)
        .json({ message: "Vous ne pouvez supprimer que vos propres services" });
    }

    // 4️⃣ Supprimer le service
    await service.deleteOne();

    // 5️⃣ Nettoyer la référence dans User.services
    await User.findByIdAndUpdate(userId, {
      $pull: { services: serviceId },
    });

    res.json({
      message: "Service supprimé avec succès",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};