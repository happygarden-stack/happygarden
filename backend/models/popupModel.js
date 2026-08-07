import { supabaseAdmin } from '../config/supabase.js';

export const PopupModel = {
  async getAll() {
    const { data, error } = await supabaseAdmin
      .from('popups')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  },

  // Returns published popups whose active window includes "now".
  // active_from/active_until are optional; a null bound is treated as unbounded.
  async getActive() {
    const nowIso = new Date().toISOString();

    let query = supabaseAdmin
      .from('popups')
      .select('*')
      .eq('published', true)
      .or(`active_from.is.null,active_from.lte.${nowIso}`)
      .or(`active_until.is.null,active_until.gte.${nowIso}`)
      .order('created_at', { ascending: false });

    const { data, error } = await query;
    if (error) throw error;
    return data;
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
