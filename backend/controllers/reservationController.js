import { ReservationModel } from '../models/reservationModel.js';
import { sendReservationNotification } from '../utils/emailService.js';

export const ReservationController = {
  async createReservation(req, res) {
    try {
      const { name, email, phone, party_title, guests } = req.body;

      if (!name || !email || !party_title) {
        return res.status(400).json({ error: 'Name, email and party title are required fields.' });
      }

      const reservation = await ReservationModel.create({
        name,
        email,
        phone,
        party_title,
        guests
      });

      // Send email notification to admin (non-blocking - don't wait for it)
      sendReservationNotification(reservation).catch(err => {
        console.error('Background email send failed:', err);
      });

      return res.status(201).json({
        message: 'Reservation submitted successfully!',
        reservation
      });
    } catch (err) {
      console.error('ReservationController createReservation error:', err.message || err);
      return res.status(500).json({ error: 'Failed to save reservation.' });
    }
  }
};
