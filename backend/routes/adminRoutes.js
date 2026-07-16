import express from 'express';
import { AdminController } from '../controllers/adminController.js';
import { verifyToken, requireRole } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/users', verifyToken, requireRole('admin'), AdminController.createUser);
router.get('/users', verifyToken, requireRole('admin'), AdminController.listUsers);
router.put('/users/:id', verifyToken, requireRole('admin'), AdminController.updateUser);
router.delete('/users/:id', verifyToken, requireRole('admin'), AdminController.deleteUser);

export default router;
