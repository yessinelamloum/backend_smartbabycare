const User = require("../models/User");
const bcrypt = require("bcryptjs");

// Ajouter un utilisateur
exports.ajouterUtilisateur = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const nouvelUser = new User({
      name,
      email,
      password,
      role,
      image: req.file ? req.file.filename : null,
    });

    await nouvelUser.save();
    res.status(201).json(nouvelUser);
  } catch (err) {
    res.status(400).json({ message: "Erreur d'ajout", error: err.message });
  }
};

// Récupérer tous les utilisateurs
exports.listerUtilisateurs = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ MISE À JOUR UTILISATEUR (AU BON NIVEAU)
exports.updateUser = async (req, res) => {
  try {
    const userId = req.params.id;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "Utilisateur introuvable" });
    }

    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;
    user.role = req.body.role || user.role;

    if (req.file) {
      user.image = req.file.filename;
    }

    await user.save();

    res.status(200).json({
      message: "Utilisateur mis à jour",
      user,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Supprimer utilisateur
exports.deleteUser = async (req, res) => {
  try {
    const userId = req.params.id;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "Utilisateur introuvable" });
    }

    await user.deleteOne();

    res.status(200).json({
      message: "Utilisateur supprimé"
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};




