import express from 'express';
import { AdminController } from '../controllers/adminController.js';
import { verifyToken, requireRole } from '../middleware/authMiddleware.js';
import { PartyModel } from '../models/partyModel.js';
import { ReservationModel } from '../models/reservationModel.js';

const router = express.Router();

router.post('/users', verifyToken, requireRole('admin'), AdminController.createUser);
router.get('/users', verifyToken, requireRole('admin'), AdminController.listUsers);
router.put('/users/:id', verifyToken, requireRole('admin'), AdminController.updateUser);
router.delete('/users/:id', verifyToken, requireRole('admin'), AdminController.deleteUser);

// GET /api/admin/stats — Dashboard data (Upcoming, Published, List of upcoming events, reservations)
router.get('/stats', verifyToken, requireRole('admin', 'manager'), async (req, res) => {
  try {
    const parties = await PartyModel.getAll();
    const reservations = await ReservationModel.getAll();

    const now = new Date();
    // Normalize date strings for comparison (taking only YYYY-MM-DD from today)
    const todayStr = now.toISOString().slice(0, 10);

    const upcomingParties = parties.filter(p => {
      const pDate = p.event_date || p.date || '';
      return pDate >= todayStr;
    });

    const publishedParties = parties.filter(p => p.published !== false);

    return res.status(200).json({
      upcoming: upcomingParties.length,
      published: publishedParties.length,
      upcomingEvents: upcomingParties.map(p => ({
        id: p.id,
        title: p.title_en || p.title_de,
        date: p.event_date || p.date,
        time: p.event_time || p.time,
        published: p.published !== false
      })),
      reservationsCount: reservations.length,
      // Return sorted reservations descending (recent first)
      reservations: [...reservations].sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    });
  } catch (err) {
    console.error('Admin stats route error:', err.message || err);
    return res.status(500).json({ error: 'Failed to load stats.' });
  }
});

// GET /api/admin/reservations — Retrieve all guest reservations
router.get('/reservations', verifyToken, requireRole('admin', 'manager'), async (req, res) => {
  try {
    const list = await ReservationModel.getAll();
    const sorted = [...list].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    return res.status(200).json({ reservations: sorted });
  } catch (err) {
    console.error('Admin reservations route error:', err.message || err);
    return res.status(500).json({ error: 'Failed to retrieve reservations.' });
  }
});

export default router;
