import express from 'express';
import multer from 'multer';
import { PopupController } from '../controllers/popupController.js';
import { verifyToken, requireRole } from '../middleware/authMiddleware.js';

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 100 * 1024 * 1024
  }
});

// Public: popups currently in their active window
router.get('/active', PopupController.getActivePopups);

// Admin: list all popups
router.get(
  '/',
  verifyToken,
  requireRole('admin', 'manager'),
  PopupController.getAllPopups
);

// Create
router.post(
  '/',
  verifyToken,
  requireRole('admin', 'manager'),
  PopupController.createPopup
);

// Update
router.put(
  '/:id',
  verifyToken,
  requireRole('admin', 'manager'),
  PopupController.updatePopup
);

// Delete
router.delete(
  '/:id',
  verifyToken,
  requireRole('admin'),
  PopupController.deletePopup
);

// Upload image/video
router.post(
  '/upload-media',
  verifyToken,
  requireRole('admin', 'manager'),
  upload.single('file'),
  PopupController.uploadMedia
);

export default router;
