import { PartyModel } from '../models/partyModel.js';
import { supabaseAdmin } from '../config/supabase.js';

export const PartyController = {
  async getAllParties(req, res) {
    try {
      const parties = await PartyModel.getAll();
      return res.status(200).json(parties);
    } catch (error) {
      console.error('Error fetching parties:', error);
      return res.status(500).json({ error: 'Failed to fetch parties' });
    }
  },

  async uploadBanner(req, res) {
    if (!req.file) {
      return res.status(400).json({ error: 'No file was uploaded' });
    }

    try {
      const { buffer, mimetype, originalname } = req.file;
      const safeName = `${Date.now()}-${originalname.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
      const filePath = `party-banners/${safeName}`;

      const { error: uploadError } = await supabaseAdmin.storage
        .from('party-banners')
        .upload(filePath, buffer, {
          contentType: mimetype,
          upsert: true
        });

      if (uploadError) {
        console.error('Supabase upload error:', uploadError);
        throw uploadError;
      }

      const { data: urlData, error: urlError } = await supabaseAdmin.storage
        .from('party-banners')
        .getPublicUrl(filePath);

      if (urlError) throw urlError;

      const mediaType = mimetype.startsWith('video') ? 'video' : 'image';

      return res.status(201).json({ url: urlData.publicUrl, type: mimetype });
    } catch (error) {
      console.error('Error uploading banner:', error);
      return res.status(500).json({ error: error.message || 'Failed to upload banner' });
    }
  },

  async createParty(req, res) {
    const { event_date, date, title_de, title_en, description_de, description_en, event_time, time, price, location, dress_code, special_offers, vip_table, media_url, media_type, published } = req.body;

    if (!(event_date || date) || !title_de || !title_en || !(event_time || time)) {
      return res.status(400).json({ error: 'Event date, title, and time are required' });
    }

    try {
      const newParty = await PartyModel.create({
        event_date: event_date || date,
        event_time: event_time || time,
        title_de,
        title_en,
        description_de: description_de || '',
        description_en: description_en || '',
        price: price || null,
        location,
        dress_code,
        special_offers,
        vip_table,
        media_url: media_url || null,
        media_type: media_type || null,
        published: typeof published !== 'undefined' ? published : true,
        created_by: req.user?.id
      });
      return res.status(201).json(newParty);
    } catch (error) {
      console.error('Error creating party:', error);
      return res.status(500).json({ error: error.message || 'Failed to create party' });
    }
  },

  async updateParty(req, res) {
    const { id } = req.params;
    const { event_date, date, title_de, title_en, description_de, description_en, event_time, time, price, location, dress_code, special_offers, vip_table, media_url, media_type, published } = req.body;

    if (!(event_date || date) || !title_de || !title_en || !(event_time || time)) {
      return res.status(400).json({ error: 'Event date, title, and time are required' });
    }

    try {
      const updatedParty = await PartyModel.update(id, {
        event_date: event_date || date,
        event_time: event_time || time,
        title_de,
        title_en,
        description_de: description_de || '',
        description_en: description_en || '',
        price: price || null,
        location,
        dress_code,
        special_offers,
        vip_table,
        media_url: media_url || null,
        media_type: media_type || null,
        published: typeof published !== 'undefined' ? published : true
      });
      return res.status(200).json(updatedParty);
    } catch (error) {
      console.error('Error updating party:', error);
      return res.status(500).json({ error: error.message || 'Failed to update party' });
    }
  },

  async deleteParty(req, res) {
    const { id } = req.params;
    try {
      await PartyModel.delete(id);
      return res.status(200).json({ message: 'Party deleted successfully' });
    } catch (error) {
      console.error('Error deleting party:', error);
      return res.status(500).json({ error: error.message || 'Failed to delete party' });
    }
  }
};
