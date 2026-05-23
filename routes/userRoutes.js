const express = require("express");

const router = express.Router();

const userController = require("../controllers/userController");

const protect = require("../middlewares/authMiddleware");

const authorize = require("../middlewares/roleMiddleware");

const upload = require("../middlewares/upload");

// GET USERS
router.get(
  "/",
  protect,
  authorize(["admin"]),
  userController.listerUtilisateurs,
);

// CREATE USER
router.post(
  "/create",
  protect,
  authorize(["admin"]),
  upload.single("image"),
  userController.createUser,
);

// UPDATE USER
router.put(
  "/update/:id",
  protect,
  authorize(["admin"]),
  upload.single("image"),
  userController.updateUser,
);

// DELETE USER
router.delete(
  "/delete/:id",
  protect,
  authorize(["admin"]),
  userController.deleteUser,
);

// BABYSITTERS
router.get("/babysitters", userController.getBabySitters);

router.get("/babysitter/:id", userController.getBabysitterById);

// PROFILE
router.put(
  "/profile/update",
  protect,
  upload.single("image"),
  userController.updateMyProfile,
);

module.exports = router;
