import { supabaseAdmin } from "../config/supabase.js";


export const UserModel = {


  async createProfile(user){


    const {
      data,
      error
    } =
    await supabaseAdmin
      .from("profiles")
      .insert([

        {
          id:user.id,

          email:user.email,

          full_name:user.full_name,

          role:user.role

        }

      ])
      .select()
      .single();



    if(error){

      throw error;

    }


    return data;


  },





  async getProfile(id){


    const {
      data,
      error
    } =
    await supabaseAdmin
      .from("profiles")
      .select("*")
      .eq("id",id)
      .single();



    if(error){

      throw error;

    }


    return data;


  }



};