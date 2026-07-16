import fs from 'fs';
import path from 'path';

// Store reservations inside the backend/data/ folder
const filePath = path.resolve('data/reservations.json');

// Ensure directory and file exist
function ensureFile() {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify([], null, 2));
  }
}

export const ReservationModel = {
  async getAll() {
    ensureFile();
    try {
      const content = fs.readFileSync(filePath, 'utf-8');
      return JSON.parse(content || '[]');
    } catch (err) {
      console.error('Failed to read reservations file:', err);
      return [];
    }
  },

  async create(reservationData) {
    ensureFile();
    const list = await this.getAll();
    
    const newReservation = {
      id: 'res_' + Date.now() + '_' + Math.random().toString(36).substring(2, 11),
      name: reservationData.name,
      email: reservationData.email,
      phone: reservationData.phone || '',
      party_title: reservationData.party_title || '',
      guests: parseInt(reservationData.guests || '1', 10),
      created_at: new Date().toISOString()
    };

    list.push(newReservation);
    try {
      fs.writeFileSync(filePath, JSON.stringify(list, null, 2));
    } catch (err) {
      console.error('Failed to write to reservations file:', err);
      throw new Error('Database write error');
    }
    return newReservation;
  }
};
