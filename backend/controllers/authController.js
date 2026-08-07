import { supabase, supabaseAdmin } from "../config/supabase.js";
import { UserModel } from "../models/userModel.js";
import { sendPasswordResetCode } from "../utils/emailService.js";
import { PasswordResetStore } from "../utils/passwordResetStore.js";


export const AuthController = {


  // REGISTER USER
  async enroll(req, res) {
    const { email, password, full_name } = req.body;
    const role = "user"; // public signup always creates regular users

    const allowedRoles = ["admin", "user"];

    if (!email || !password || !full_name) {
      return res.status(400).json({ error: "Full name, email and password are required" });
    }

    if (!allowedRoles.includes(role)) {
      return res.status(400).json({ error: "Invalid role" });
    }

    // Enforce one-admin policy: check if an admin already exists before creating a new admin
    if (role === "admin") {
      try {
        const { data: existingAdmins, error: adminsErr } = await supabaseAdmin
          .from("profiles")
          .select("id")
          .eq("role", "admin")
          .limit(1);

        if (adminsErr) {
          console.error("Error checking existing admins:", adminsErr.message || adminsErr);
          return res.status(500).json({ error: "Server error" });
        }

        const hasAdmins = Array.isArray(existingAdmins) && existingAdmins.length > 0;
        if (hasAdmins) {
          return res.status(403).json({ error: "Admin account already exists" });
        }
      } catch (err) {
        console.error("Admin existence check failed:", err.message || err);
        return res.status(500).json({ error: "Server error" });
      }
    }

    try {
      // Create Supabase Auth user with service role to avoid repeated email-confirmation rate limits
      const { data, error } = await supabaseAdmin.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
        user_metadata: { role }
      });

      if (error) throw error;

      if (!data?.user) {
        return res.status(400).json({ error: "User creation failed" });
      }

      // Create profile record
      const profile = await UserModel.createProfile({
        id: data.user.id,
        email,
        full_name,
        role
      });

      return res.status(201).json({ message: "User created successfully", user: profile });
    } catch (error) {
      console.error("Register error:", error.message || error);
      return res.status(400).json({ error: error.message || "Registration failed" });
    }
  },





  async login(req, res) {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      if (error) {
        throw error;
      }

      let profile = null;
      try {
        profile = await UserModel.getProfile(data.user.id);
      } catch (err) {
        console.warn("Could not fetch profile during login:", err.message);
      }

      const userPayload = profile || {
        id: data.user.id,
        email: data.user.email,
        full_name: data.user.user_metadata?.full_name || data.user.email,
        role: data.user.user_metadata?.role || "admin"
      };

      return res.status(200).json({
        message: "Login successful",
        token: data.session.access_token,
        user: userPayload
      });
    } catch (error) {
      console.error("Login error:", error.message || error);
      return res.status(401).json({ error: error.message || "Invalid credentials" });
    }
  },


  // REQUEST PASSWORD RESET CODE
  async requestPasswordReset(req, res) {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ error: "Email is required" });
    }

    const cleanEmail = email.trim().toLowerCase();

    try {
      // 1. Look up user by email in profiles table (fast & reliable)
      let userId = null;
      const { data: profile } = await supabaseAdmin
        .from("profiles")
        .select("id")
        .ilike("email", cleanEmail)
        .maybeSingle();

      if (profile?.id) {
        userId = profile.id;
      } else {
        // Fallback to checking Supabase Auth listUsers
        const { data: usersData } = await supabaseAdmin.auth.admin.listUsers();
        const userList = usersData?.users || [];
        const found = userList.find(u => u.email && u.email.toLowerCase() === cleanEmail);
        if (found) userId = found.id;
      }

      if (!userId) {
        // Return 200 for security so email existence is not exposed
        return res.status(200).json({ message: "If this email is registered, a reset code has been sent." });
      }

      // 2. Generate a 6-digit code
      const code = Math.floor(100000 + Math.random() * 900000).toString();

      // Store the code (keyed by lowercased email)
      PasswordResetStore.set(cleanEmail, code);

      // 3. Send code via SMTP email service
      const sent = await sendPasswordResetCode(cleanEmail, code);

      if (!sent) {
        // If SMTP is unconfigured or fails on cloud host, trigger Supabase native auth reset email as fallback
        console.warn("SMTP email send failed/unconfigured. Falling back to Supabase native reset email...");
        const { error: sbErr } = await supabase.auth.resetPasswordForEmail(cleanEmail);
        if (sbErr) {
          console.error("Supabase reset email fallback error:", sbErr.message);
          return res.status(500).json({ error: "Failed to send reset email. Please ensure EMAIL_USER / EMAIL_PASS are set in backend .env." });
        }
      }

      return res.status(200).json({ message: "If this email is registered, a reset code has been sent." });
    } catch (error) {
      console.error("Request password reset error:", error.message || error);
      return res.status(500).json({ error: error.message || "Failed to process request" });
    }
  },

  // COMPLETE PASSWORD RESET
  async completePasswordReset(req, res) {
    const { email, code, newPassword } = req.body;

    if (!email || !code || !newPassword) {
      return res.status(400).json({ error: "Email, code, and new password are required" });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ error: "Password must be at least 6 characters" });
    }

    const cleanEmail = email.trim().toLowerCase();

    // Verify the code
    if (!PasswordResetStore.verify(cleanEmail, code)) {
      return res.status(400).json({ error: "Invalid or expired reset code" });
    }

    try {
      // Find user ID from profiles or auth admin list
      let userId = null;
      const { data: profile } = await supabaseAdmin
        .from("profiles")
        .select("id")
        .ilike("email", cleanEmail)
        .maybeSingle();

      if (profile?.id) {
        userId = profile.id;
      } else {
        const { data: usersData } = await supabaseAdmin.auth.admin.listUsers();
        const userList = usersData?.users || [];
        const found = userList.find(u => u.email && u.email.toLowerCase() === cleanEmail);
        if (found) userId = found.id;
      }

      if (!userId) {
        return res.status(404).json({ error: "User not found" });
      }

      // Update the password using admin API
      const { error: updateError } = await supabaseAdmin.auth.admin.updateUserById(
        userId,
        { password: newPassword }
      );

      if (updateError) throw updateError;

      // Remove the used code
      PasswordResetStore.remove(cleanEmail);

      return res.status(200).json({ message: "Password reset successful. You can now login with your new password." });
    } catch (error) {
      console.error("Complete password reset error:", error.message || error);
      return res.status(500).json({ error: error.message || "Failed to reset password" });
    }
  }

};
