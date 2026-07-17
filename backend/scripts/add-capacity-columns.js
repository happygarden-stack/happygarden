/**
 * Run this script once to add capacity columns to the parties table in Supabase.
 * Usage: node scripts/add-capacity-columns.js
 */
import { supabaseAdmin } from '../config/supabase.js';

async function addColumns() {
  console.log('Adding capacity columns to parties table...');

  // Add max_capacity column
  const { error: err1 } = await supabaseAdmin.rpc('execute_sql', {
    sql: `ALTER TABLE parties ADD COLUMN IF NOT EXISTS max_capacity INTEGER DEFAULT NULL;`
  });
  if (err1) console.log('Note: max_capacity column may already exist or RPC not available:', err1.message);

  // Add vip_capacity column
  const { error: err2 } = await supabaseAdmin.rpc('execute_sql', {
    sql: `ALTER TABLE parties ADD COLUMN IF NOT EXISTS vip_capacity INTEGER DEFAULT NULL;`
  });
  if (err2) console.log('Note: vip_capacity column may already exist or RPC not available:', err2.message);

  console.log('Done. If errors occurred above, please run the SQL manually in Supabase dashboard.');
  console.log('SQL to run:');
  console.log('  ALTER TABLE parties ADD COLUMN IF NOT EXISTS max_capacity INTEGER DEFAULT NULL;');
  console.log('  ALTER TABLE parties ADD COLUMN IF NOT EXISTS vip_capacity INTEGER DEFAULT NULL;');
}

addColumns();