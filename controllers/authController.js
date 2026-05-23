const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

//Connexion Register
exports.register = async (req, res) => {
  const {
    name,
    email,
    password,
    role,
    skills,
    bio,
    rating,
    availability,
    telephone,
  } = req.body;

  try {
    const userExiste = await User.findOne({ email });
    if (userExiste) {
      return res.status(400).json({ message: "Utlisateur déja existant" });
    }
    // 🔥 Gestion availability
    let dispoArray;
    if (Array.isArray(availability)) {
      dispoArray = availability.map(Boolean);
    } else if (typeof availability === "string") {
      // si form-data JSON
      dispoArray = JSON.parse(availability).map(Boolean);
    } else {
      dispoArray = undefined; // ou laisse le default du schema
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      image: req.file ? req.file.filename : null,
      skills: Array.isArray(skills) ? skills : [],
      bio,
      rating,
      telephone,
      availability: dispoArray,
    });
    res.status(201).json({ message: "Inscription réussie" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//Connexion Login
exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Utlisateur introuvable" });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      {
        return res.status(400).json({ message: "Mot de passe incorrecte" });
      }
    }

    const token = jwt.sign(
      { id: user._id, role: user.role, name: user.name, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );
    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
