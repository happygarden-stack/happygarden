import { supabaseAdmin } from "../config/supabase.js";
import { UserModel } from "../models/userModel.js";

export const AdminController = {

  // Create a new user (manager/employee/admin) by an authenticated admin
  async createUser(req, res) {
    try {
      const { email, password, full_name, role = 'manager' } = req.body;

      if (!email || !password || !full_name) {
        return res.status(400).json({ error: 'full_name, email and password are required' });
      }

      // Create auth user using service role to avoid emails
      const { data, error } = await supabaseAdmin.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
        user_metadata: { role }
      });

      if (error) throw error;

      if (!data?.user) return res.status(400).json({ error: 'User creation failed' });

      const profile = await UserModel.createProfile({
        id: data.user.id,
        email,
        full_name,
        role
      });

      return res.status(201).json({ message: 'User created', user: profile });
    } catch (err) {
      console.error('Admin createUser error:', err.message || err);
      return res.status(400).json({ error: err.message || 'Create user failed' });
    }
  },

  // List users
  async listUsers(req, res) {
    try {
      const { data, error } = await supabaseAdmin.from('profiles').select('*');
      if (error) throw error;
      return res.status(200).json({ users: data });
    } catch (err) {
      console.error('Admin listUsers error:', err.message || err);
      return res.status(400).json({ error: err.message || 'List users failed' });
    }
  },

  // Update user profile
  async updateUser(req, res) {
    try {
      const { id } = req.params;

      // Whitelist updatable fields only — never spread raw req.body into the
      // update, which would let a client overwrite id/created_at/etc. via an
      // unexpected or malicious field in the payload.
      const allowedFields = ['full_name', 'email', 'role'];
      const updates = {};
      for (const field of allowedFields) {
        if (typeof req.body[field] !== 'undefined') {
          updates[field] = req.body[field];
        }
      }

      if (Object.keys(updates).length === 0) {
        return res.status(400).json({ error: 'No valid fields provided to update' });
      }

      if (updates.role && !['admin', 'manager', 'user'].includes(updates.role)) {
        return res.status(400).json({ error: 'Invalid role' });
      }

      const { data, error } = await supabaseAdmin.from('profiles').update(updates).eq('id', id).select().single();
      if (error) throw error;
      return res.status(200).json({ user: data });
    } catch (err) {
      console.error('Admin updateUser error:', err.message || err);
      return res.status(400).json({ error: err.message || 'Update user failed' });
    }
  },

  // Delete user (profile and auth user when possible)
  async deleteUser(req, res) {
    try {
      const { id } = req.params;

      // Attempt to delete auth user via admin API if available
      try {
        if (supabaseAdmin.auth.admin?.deleteUser) {
          await supabaseAdmin.auth.admin.deleteUser(id);
        }
      } catch (e) {
        // Non-fatal
        console.warn('Could not delete auth user via admin API:', e.message || e);
      }

      const { data, error } = await supabaseAdmin.from('profiles').delete().eq('id', id).select().single();
      if (error) throw error;
      return res.status(200).json({ message: 'User deleted', user: data });
    } catch (err) {
      console.error('Admin deleteUser error:', err.message || err);
      return res.status(400).json({ error: err.message || 'Delete user failed' });
    }
  }

};
