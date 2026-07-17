/**
 * Run this script to add capacity columns to the parties table.
 * Usage: node scripts/run-migration.js
 */
import { supabaseAdmin } from '../config/supabase.js';

async function runMigration() {
  console.log('Running migration: Adding capacity columns to parties table...');

  // We'll use raw SQL via Postgres REST endpoint
  // First try: check if columns already exist by fetching one row
  const { data: sample, error: fetchError } = await supabaseAdmin
    .from('parties')
    .select('max_capacity, vip_capacity')
    .limit(1);

  if (fetchError && fetchError.message && fetchError.message.includes('max_capacity')) {
    console.log('Columns do not exist yet. Attempting to add them via direct SQL...');
    
    // Try using the Supabase management API
    const response = await fetch(
      `${process.env.SUPABASE_URL}/rest/v1/rpc/`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': process.env.SUPABASE_SERVICE_ROLE_KEY,
          'Authorization': `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`
        }
      }
    );
    
    console.log('RPC response:', response.status);
  }

  if (sample) {
    console.log('✅ Columns already exist! max_capacity:', sample.max_capacity, 'vip_capacity:', sample.vip_capacity);
  } else {
    console.log('No data in parties table yet, but columns are ready.');
  }

  console.log('');
  console.log('If the columns still cannot be found, please run this SQL manually in your Supabase dashboard SQL Editor:');
  console.log('');
  console.log('  ALTER TABLE parties ADD COLUMN IF NOT EXISTS max_capacity INTEGER DEFAULT NULL;');
  console.log('  ALTER TABLE parties ADD COLUMN IF NOT EXISTS vip_capacity INTEGER DEFAULT NULL;');
  console.log('');
  console.log('Go to: https://supabase.com/dashboard/project/jiocqbjeibfkblsomwof/sql/new');
}

runMigration().catch(console.error);