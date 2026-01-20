 
// controllers/userController.js 
const User = require("../models/User"); 
 const bcrypt = require("bcryptjs");
// Ajouter un utilisateur 
exports.ajouterUtilisateur = async (req, res) => { 
  try { const {name,email,password,role }=req.body;
  const nouvelUser=new User({
  name,
  email,
  password,
  role,
  image:req.file?req.file.filename:null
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