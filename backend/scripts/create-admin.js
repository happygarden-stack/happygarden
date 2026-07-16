// One-time script to create (or repair) the first admin account.
// NOT part of the live app — run manually, then close the terminal.
//
// Usage (PowerShell), from the backend/ folder:
//   $env:ADMIN_EMAIL="happygarden@myreviewmedia.com"
//   $env:ADMIN_PASSWORD="the-real-password"
//   $env:ADMIN_FULL_NAME="Happy Garden"
//   node scripts/create-admin.js
//
// Safe to run multiple times: if the Auth user already exists but has
// no matching profiles row, this repairs it instead of creating a
// duplicate account.

import { supabaseAdmin } from '../config/supabase.js';

async function createAdmin() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  const fullName = process.env.ADMIN_FULL_NAME || 'Admin';

  if (!email || !password) {
    console.error('Missing ADMIN_EMAIL or ADMIN_PASSWORD environment variables.');
    process.exit(1);
  }

  try {
    // Check auth.users directly — this is the real source of truth,
    // not the profiles table, which can be missing a row even when
    // the Auth account exists.
    const { data: userList, error: listError } = await supabaseAdmin.auth.admin.listUsers();
    if (listError) throw listError;

    const existingAuthUser = userList.users.find(u => u.email === email);

    let userId;

    if (existingAuthUser) {
      console.log(`Auth user already exists for ${email} (id: ${existingAuthUser.id}).`);
      userId = existingAuthUser.id;
    } else {
      const { data, error } = await supabaseAdmin.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
        user_metadata: { role: 'admin' }
      });

      if (error) throw error;
      if (!data?.user) throw new Error('User creation returned no user object.');

      userId = data.user.id;
      console.log(`Auth user created for ${email} (id: ${userId}).`);
    }

    const { data: existingProfile, error: profileCheckError } = await supabaseAdmin
      .from('profiles')
      .select('id, role')
      .eq('id', userId)
      .maybeSingle();

    if (profileCheckError) throw profileCheckError;

    if (existingProfile) {
      console.log(`Profile already exists for ${email} (role: ${existingProfile.role}). Nothing to do.`);
    } else {
      const { error: insertError } = await supabaseAdmin
        .from('profiles')
        .insert([{
          id: userId,
          email,
          full_name: fullName,
          role: 'admin'
        }]);

      if (insertError) throw insertError;

      console.log(`Profile created for ${email} with role 'admin'.`);
    }

    console.log('Done. This account can now log in.');
  } catch (err) {
    console.error('Failed to create/repair admin account:', err.message || err);
    process.exit(1);
  }
}

createAdmin();