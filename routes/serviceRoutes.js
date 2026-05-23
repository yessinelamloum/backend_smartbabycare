///// routes/serviceRoutes.js
const express = require("express");
const router = express.Router();

const protect = require("../middlewares/authMiddleware");
const authorize = require("../middlewares/roleMiddleware");

const serviceController = require("../controllers/serviceController");
router.post(
  "/create",
  protect,
  authorize("babysitter"),
  serviceController.createService,
);
router.put(
  "/update/:id",
  protect,
  authorize("babysitter"),
  serviceController.updateService,
);
router.get("/", protect, authorize("admin"), serviceController.listerServices);

router.delete(
  "/delete/:id",
  protect,
  authorize("babysitter"),
  serviceController.deleteService,
);
module.exports = router;
