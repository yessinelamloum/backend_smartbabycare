///// routes/userRoutes.js
const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const protect = require("../middlewares/authMiddleware");
const upload = require("../middlewares/upload.js");
const authorize = require("../middlewares/roleMiddleware");
router.post(
  "/ajouter",
  upload.single("image") /*
  protect,
  authorize(["admin"]),*/,
  userController.ajouterUtilisateur,
);
router.get(
  "/",
  /*
 protect,
  authorize(["admin"]),*/ userController.listerUtilisateurs,
);

router.put(
  "/update/:id",
  /* protect, authorize("admin"), */
  upload.single("image"),
  userController.updateUser,
);
router.delete("/delete/:id",/* protect, authorize("admin")*/userController.deleteUser);



// profile & admin
router.get("/profile", protect, (req, res) => {
  res.json({ message: "Profil utilisateur", user: req.user });
});

router.get("/admin", protect, authorize(["admin"]), (req, res) => {
  res.json({ message: "Espace administrateur" });
});
module.exports = router;
