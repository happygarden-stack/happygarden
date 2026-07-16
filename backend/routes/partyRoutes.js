import express from "express";
import multer from "multer";
import { PartyController } from "../controllers/partyController.js";
import { ReservationController } from "../controllers/reservationController.js";
import { verifyToken, requireRole } from "../middleware/authMiddleware.js";

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 100 * 1024 * 1024
  }
});

// Public
router.get(
  "/",
  PartyController.getAllParties
);

// Create
router.post(
  "/",
  verifyToken,
  requireRole("admin", "manager"),
  PartyController.createParty
);

// Update
router.put(
  "/:id",
  verifyToken,
  requireRole("admin", "manager"),
  PartyController.updateParty
);

// Delete
router.delete(
  "/:id",
  verifyToken,
  requireRole("admin"),
  PartyController.deleteParty
);

// Upload image/video
router.post(
  "/upload-banner",
  verifyToken,
  requireRole("admin", "manager"),
  upload.single("file"),
  PartyController.uploadBanner
);

// Public reservation booking route
router.post("/reserve", ReservationController.createReservation);

export default router;
