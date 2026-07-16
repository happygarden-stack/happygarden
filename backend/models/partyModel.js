import { supabaseAdmin } from '../config/supabase.js';

export const PartyModel = {
  async getAll() {
    const { data, error } = await supabaseAdmin
      .from('parties')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  },

  async create(partyData) {
    const payload = {
      event_date: partyData.event_date || partyData.date,
      event_time: partyData.event_time || partyData.time,
      title_de: partyData.title_de,
      title_en: partyData.title_en,
      description_de: partyData.description_de,
      description_en: partyData.description_en,
      price: partyData.price,
      location: partyData.location,
      dress_code: partyData.dress_code,
      special_offers: partyData.special_offers,
      vip_table: partyData.vip_table,
      media_url: partyData.media_url || null,
      media_type: partyData.media_type || null,
      published: typeof partyData.published !== 'undefined' ? partyData.published : true
    };

    const { data, error } = await supabaseAdmin
      .from('parties')
      .insert([payload])
      .select();

    if (error) throw error;
    return data[0];
  },

  async update(id, partyData) {
    const payload = {
      event_date: partyData.event_date || partyData.date,
      event_time: partyData.event_time || partyData.time,
      title_de: partyData.title_de,
      title_en: partyData.title_en,
      description_de: partyData.description_de,
      description_en: partyData.description_en,
      price: partyData.price,
      location: partyData.location,
      dress_code: partyData.dress_code,
      special_offers: partyData.special_offers,
      vip_table: partyData.vip_table,
      media_url: partyData.media_url || null,
      media_type: partyData.media_type || null,
      published: typeof partyData.published !== 'undefined' ? partyData.published : true
    };

    const { data, error } = await supabaseAdmin
      .from('parties')
      .update(payload)
      .eq('id', id)
      .select();

    if (error) throw error;
    return data[0];
  },

  async delete(id) {
    const { error } = await supabaseAdmin
      .from('parties')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return true;
  }
};
