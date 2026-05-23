///// routes/reservationRoutes.js
const express = require("express");
const router = express.Router();
const reservationController = require("../controllers/reservationController");
const protect = require("../middlewares/authMiddleware");
const authorize = require("../middlewares/roleMiddleware");
router.post(
  "/create",
  /*protect,authorize(["client"]),*/ reservationController.createReservation,
);
router.get(
  "/",
  /*protect,authorize("admin"),*/ reservationController.listerReservations,
);

router.patch(
  "/:id/confirm",
  protect,
  authorize(["babysitter"]),
  reservationController.confirmReservation,
);
router.patch(
  "/:id/cancel",
  protect,
  authorize(["babysitter"]),
  reservationController.cancelReservation,
);





router.get(
  "/my-reservations",
  protect,
  authorize(["babysitter"]),
  reservationController.getMyReservations
);


router.get(
  "/parent-reservations",
  protect,
  authorize(["client"]),
  reservationController.getParentReservations
);
module.exports = router;
