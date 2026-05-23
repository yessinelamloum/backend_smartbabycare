const User = require("../models/User");
const bcrypt = require("bcryptjs");

// GET USERS
exports.listerUtilisateurs = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE USER
exports.deleteUser = async (req, res) => {
  try {
    const userId = req.params.id;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "Utilisateur introuvable" });
    }

    await user.deleteOne();

    res.status(200).json({
      message: "Utilisateur supprimé",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// GET BABY-SITTERS
exports.getBabySitters = async (req, res) => {
  try {
    const babysitters = await User.find({ role: "babysitter" }).populate(
      "services",
    );
    res.json(babysitters);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
//UPDATE PROFILE
exports.updateMyProfile = async (req, res) => {
  try {
    const userId = req.user.id; // 🔥 ID du token

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "Utilisateur introuvable" });
    }

    // 🧼 champs modifiables seulement
    user.name = req.body.name ?? user.name;
    user.role = req.body.role ?? user.role;
    user.email = req.body.email ?? user.email;
    user.adress = req.body.adress ?? user.adress;
    user.bio = req.body.bio ?? user.bio;
    user.rating = req.body.rating ?? user.rating;
    user.skills = req.body.skills ?? user.skills;

    // ✅ AVAILABILITY (TABLEAU)
    if (Array.isArray(req.body.availability)) {
      user.availability = req.body.availability.map(Boolean);
    } else if (typeof req.body.availability === "string") {
      // Si envoyé en form-data (string JSON)
      try {
        user.availability = JSON.parse(req.body.availability).map(Boolean);
      } catch (err) {
        return res.status(400).json({ message: "Availability invalide" });
      }
    }

    // 🖼️ image
    if (req.file) {
      user.image = req.file.filename;
    }

    await user.save();

    res.json({
      message: "Profil mis à jour",
      user,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//GET BABY6SITTER (wahda)-------------------------------------------------------------
exports.getBabysitterById = async (req, res) => {
  try {
    const { id } = req.params;

    // 🔒 Vérifier ID MongoDB
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ message: "ID invalide" });
    }

    const user = await User.findOne({
      _id: id,
      role: "babysitter",
    }).populate("services");

    if (!user) {
      return res.status(404).json({ message: "Babysitter introuvable" });
    }

    res.status(200).json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// CREATE USER (ADMIN)
exports.createUser = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      role,
      adress,
      bio,
      telephone,
      rating,
      skills,
      availability,
    } = req.body;

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      role,
      adress,
      bio,
      telephone,
      rating,
      skills: skills ? JSON.parse(skills) : [],
      availability: availability ? JSON.parse(availability) : [],
      image: req.file?.filename,
    });

    await newUser.save();

    res.status(201).json({
      message: "Utilisateur créé",
      user: newUser,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// UPDATE USER ADMIN
exports.updateUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "Utilisateur introuvable",
      });
    }

    user.name = req.body.name || user.name;

    user.email = req.body.email || user.email;

    user.role = req.body.role || user.role;

    user.adress = req.body.adress || user.adress;

    user.bio = req.body.bio || user.bio;

    user.telephone = req.body.telephone || user.telephone;

    user.rating = req.body.rating || user.rating;

    // SKILLS
    if (req.body.skills) {
      user.skills = JSON.parse(req.body.skills);
    }

    // PASSWORD
    if (req.body.password) {
      user.password = await bcrypt.hash(req.body.password, 10);
    }

    // IMAGE
    if (req.file) {
      user.image = req.file.filename;
    }

    await user.save();

    res.json({
      message: "Utilisateur modifié",
      user,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
