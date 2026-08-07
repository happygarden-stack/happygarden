import { supabaseAdmin } from '../config/supabase.js';

export const ReservationModel = {
  async getAll() {
    try {
      const { data, error } = await supabaseAdmin
        .from('reservations')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Supabase getAll reservations error:', error.message);
        return [];
      }
      return data || [];
    } catch (err) {
      console.error('getAll reservations exception:', err);
      return [];
    }
  },

  async create(reservationData) {
    const payload = {
      name: reservationData.name,
      email: reservationData.email,
      phone: reservationData.phone || '',
      party_title: reservationData.party_title || '',
      guests: parseInt(reservationData.guests || '1', 10),
      table_type: reservationData.table_type || null
    };

    const { data, error } = await supabaseAdmin
      .from('reservations')
      .insert([payload])
      .select();

    if (error) throw error;
    return data[0];
  }
};
