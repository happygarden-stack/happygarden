import { supabase, supabaseAdmin } from "../config/supabase.js";
import { UserModel } from "../models/userModel.js";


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





  // LOGIN USER
  async login(req,res){


    const {
      email,
      password
    } = req.body;



    if(!email || !password){


      return res.status(400).json({

        error:"Email and password are required"

      });


    }



    try {



      const {
        data,
        error
      } =
      await supabase.auth.signInWithPassword({

        email,

        password

      });



      if(error){

        throw error;

      }



      const profile =
        await UserModel.getProfile(
          data.user.id
        );



      return res.status(200).json({

        message:"Login successful",

        token:
        data.session.access_token,


        user:profile

      });



    }catch(error){


      console.error(
        "Login error:",
        error.message
      );



      return res.status(401).json({

        error:error.message

      });


    }


  }



};