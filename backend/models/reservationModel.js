import { supabaseAdmin } from '../config/supabase.js';

export const ReservationModel = {
  async getAll() {
    const { data, error } = await supabaseAdmin
      .from('reservations')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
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
