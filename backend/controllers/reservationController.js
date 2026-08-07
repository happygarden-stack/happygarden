import { ReservationModel } from '../models/reservationModel.js';
import { sendReservationNotification } from '../utils/emailService.js';

// Simple in-memory rate limiter for the public reservation endpoint —
// no new dependency required, matches the pattern already used by
// PasswordResetStore for in-memory throttling.
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5; // per IP, per window
const requestLog = new Map(); // ip -> array of request timestamps

function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = (requestLog.get(ip) || []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );

  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestLog.set(ip, timestamps);
    return true;
  }

  timestamps.push(now);
  requestLog.set(ip, timestamps);
  return false;
}

// Basic RFC-5322-ish check — good enough to reject obvious garbage
// without being overly strict about edge-case valid addresses.
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const ReservationController = {
  async createReservation(req, res) {
    try {
      const ip = req.ip || req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown';

      if (isRateLimited(ip)) {
        return res.status(429).json({ error: 'Too many reservation requests. Please try again later.' });
      }

      const { name, email, phone, party_title, guests } = req.body;

      if (!name || !email || !party_title) {
        return res.status(400).json({ error: 'Name, email and party title are required fields.' });
      }

      if (typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
        return res.status(400).json({ error: 'Please provide a valid email address.' });
      }

      const parsedGuests = parseInt(guests, 10);
      if (guests !== undefined && guests !== '' && (Number.isNaN(parsedGuests) || parsedGuests < 1 || parsedGuests > 500)) {
        return res.status(400).json({ error: 'Guests must be a number between 1 and 500.' });
      }

      const reservation = await ReservationModel.create({
        name,
        email: email.trim(),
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
