import { PopupModel } from '../models/popupModel.js';
import { supabaseAdmin } from '../config/supabase.js';

export const PopupController = {
  // Public: all popups currently within their active window and published.
  async getActivePopups(req, res) {
    try {
      const popups = await PopupModel.getActive();
      return res.status(200).json(popups);
    } catch (error) {
      console.error('Error fetching active popups:', error);
      return res.status(500).json({ error: 'Failed to fetch active popups' });
    }
  },

  // Admin: all popups, regardless of date/published status.
  async getAllPopups(req, res) {
    try {
      const popups = await PopupModel.getAll();
      return res.status(200).json(popups);
    } catch (error) {
      console.error('Error fetching popups:', error);
      return res.status(500).json({ error: 'Failed to fetch popups' });
    }
  },

  async uploadMedia(req, res) {
    if (!req.file) {
      return res.status(400).json({ error: 'No file was uploaded' });
    }

    try {
      const { buffer, mimetype, originalname } = req.file;
      const safeName = `${Date.now()}-${originalname.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
      const filePath = `popup-media/${safeName}`;

      const { error: uploadError } = await supabaseAdmin.storage
        .from('popup-media')
        .upload(filePath, buffer, {
          contentType: mimetype,
          upsert: true
        });

      if (uploadError) {
        console.error('Supabase upload error:', uploadError);
        throw uploadError;
      }

      const { data: urlData, error: urlError } = await supabaseAdmin.storage
        .from('popup-media')
        .getPublicUrl(filePath);

      if (urlError) throw urlError;

      return res.status(201).json({ url: urlData.publicUrl, type: mimetype });
    } catch (error) {
      console.error('Error uploading popup media:', error);
      return res.status(500).json({ error: error.message || 'Failed to upload media' });
    }
  },

  async createPopup(req, res) {
    const { title_de, title_en, description_de, description_en, media_url, media_type, link_url, active_from, active_until, published } = req.body;

    if (!title_de || !title_en) {
      return res.status(400).json({ error: 'Title (DE and EN) is required' });
    }

    try {
      const newPopup = await PopupModel.create({
        title_de,
        title_en,
        description_de,
        description_en,
        media_url,
        media_type,
        link_url,
        active_from,
        active_until,
        published
      });
      return res.status(201).json(newPopup);
    } catch (error) {
      console.error('Error creating popup:', error);
      return res.status(500).json({ error: error.message || 'Failed to create popup' });
    }
  },

  async updatePopup(req, res) {
    const { id } = req.params;
    const { title_de, title_en, description_de, description_en, media_url, media_type, link_url, active_from, active_until, published } = req.body;

    if (!title_de || !title_en) {
      return res.status(400).json({ error: 'Title (DE and EN) is required' });
    }

    try {
      const updatedPopup = await PopupModel.update(id, {
        title_de,
        title_en,
        description_de,
        description_en,
        media_url,
        media_type,
        link_url,
        active_from,
        active_until,
        published
      });
      return res.status(200).json(updatedPopup);
    } catch (error) {
      console.error('Error updating popup:', error);
      return res.status(500).json({ error: error.message || 'Failed to update popup' });
    }
  },

  async deletePopup(req, res) {
    const { id } = req.params;
    try {
      await PopupModel.delete(id);
      return res.status(200).json({ message: 'Popup deleted successfully' });
    } catch (error) {
      console.error('Error deleting popup:', error);
      return res.status(500).json({ error: error.message || 'Failed to delete popup' });
    }
  }
};
