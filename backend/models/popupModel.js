import { supabaseAdmin } from '../config/supabase.js';

export const PopupModel = {
  async getAll() {
    try {
      const { data, error } = await supabaseAdmin
        .from('popups')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Supabase getAll popups error:', error.message);
        return [];
      }
      return data || [];
    } catch (err) {
      console.error('getAll popups exception:', err);
      return [];
    }
  },

  // Returns published popups whose active window includes "now".
  // active_from/active_until are optional; a null bound is treated as unbounded.
  async getActive() {
    try {
      const { data, error } = await supabaseAdmin
        .from('popups')
        .select('*')
        .eq('published', true)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Supabase getActive popups error:', error.message);
        return [];
      }

      const now = new Date();
      return (data || []).filter(p => {
        if (p.active_from) {
          const fromDate = new Date(p.active_from);
          if (!isNaN(fromDate.getTime()) && fromDate > now) return false;
        }
        if (p.active_until) {
          const untilDate = new Date(p.active_until);
          if (!isNaN(untilDate.getTime()) && untilDate < now) return false;
        }
        return true;
      });
    } catch (err) {
      console.error('getActive popups exception:', err);
      return [];
    }
  },

  async getById(id) {
    const { data, error } = await supabaseAdmin
      .from('popups')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  },

  async create(popupData) {
    const payload = {
      title_de: popupData.title_de,
      title_en: popupData.title_en,
      description_de: popupData.description_de || '',
      description_en: popupData.description_en || '',
      media_url: popupData.media_url || null,
      media_type: popupData.media_type || null,
      link_url: popupData.link_url || null,
      active_from: popupData.active_from || null,
      active_until: popupData.active_until || null,
      published: typeof popupData.published !== 'undefined' ? popupData.published : true
    };

    const { data, error } = await supabaseAdmin
      .from('popups')
      .insert([payload])
      .select();

    if (error) throw error;
    return data[0];
  },

  async update(id, popupData) {
    const payload = {
      title_de: popupData.title_de,
      title_en: popupData.title_en,
      description_de: popupData.description_de || '',
      description_en: popupData.description_en || '',
      media_url: popupData.media_url || null,
      media_type: popupData.media_type || null,
      link_url: popupData.link_url || null,
      active_from: popupData.active_from || null,
      active_until: popupData.active_until || null,
      published: typeof popupData.published !== 'undefined' ? popupData.published : true
    };

    const { data, error } = await supabaseAdmin
      .from('popups')
      .update(payload)
      .eq('id', id)
      .select();

    if (error) throw error;
    return data[0];
  },

  async delete(id) {
    const { error } = await supabaseAdmin
      .from('popups')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return true;
  }
};
