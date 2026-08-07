/**
 * Run this script once to create the reservations table in Supabase, then
 * import any existing rows from the local backend/data/reservations.json
 * file into it.
 *
 * Usage: node scripts/add-reservations-table.js
 *
 * This migrates reservation storage off the local JSON file (which does not
 * survive redeploys/restarts on most hosts, and has no protection against
 * concurrent writes) and onto Supabase/Postgres, matching how parties,
 * users, and popups are stored.
 *
 * NOTE: Supabase's JS client cannot run arbitrary DDL unless an "execute_sql"
 * RPC function has been created in your project (same caveat as the sibling
 * scripts add-capacity-columns.js and add-popups-table.js). If the RPC call
 * below fails or is unavailable, run the SQL block manually in the Supabase
 * dashboard SQL editor, then re-run this script to import the JSON rows
 * (table creation will just be skipped/reported as already failed, which is
 * fine — the import step below doesn't depend on it succeeding here).
 */
import fs from 'fs';
import path from 'path';
import { supabaseAdmin } from '../config/supabase.js';

const CREATE_TABLE_SQL = `
CREATE TABLE IF NOT EXISTS reservations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  legacy_id TEXT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT DEFAULT '',
  party_title TEXT DEFAULT '',
  guests INTEGER NOT NULL DEFAULT 1,
  table_type TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_reservations_created_at ON reservations (created_at DESC);
`;

async function createTable() {
  console.log('Creating reservations table...');

  const { error } = await supabaseAdmin.rpc('execute_sql', { sql: CREATE_TABLE_SQL });

  if (error) {
    console.log('RPC execute_sql not available or failed:', error.message);
    console.log('\nPlease run the following SQL manually in the Supabase SQL editor:\n');
    console.log(CREATE_TABLE_SQL);
    return false;
  }

  console.log('Done. reservations table created (or already existed).');
  return true;
}

async function importLegacyReservations() {
  const filePath = path.resolve('data/reservations.json');

  if (!fs.existsSync(filePath)) {
    console.log('No legacy data/reservations.json file found — nothing to import.');
    return;
  }

  let legacyRows;
  try {
    legacyRows = JSON.parse(fs.readFileSync(filePath, 'utf-8') || '[]');
  } catch (err) {
    console.error('Failed to parse data/reservations.json:', err.message);
    return;
  }

  if (!Array.isArray(legacyRows) || legacyRows.length === 0) {
    console.log('Legacy reservations file is empty — nothing to import.');
    return;
  }

  // Skip rows already imported (matched by legacy_id) so this script is safe to re-run.
  const { data: existing, error: existingError } = await supabaseAdmin
    .from('reservations')
    .select('legacy_id')
    .not('legacy_id', 'is', null);

  if (existingError) {
    console.error('Could not check for already-imported rows:', existingError.message);
    console.log('Skipping import to avoid creating duplicates. Run again once the table is confirmed working.');
    return;
  }

  const alreadyImported = new Set((existing || []).map(r => r.legacy_id));
  const toImport = legacyRows
    .filter(r => !alreadyImported.has(r.id))
    .map(r => ({
      legacy_id: r.id,
      name: r.name,
      email: r.email,
      phone: r.phone || '',
      party_title: r.party_title || '',
      guests: parseInt(r.guests || '1', 10),
      table_type: r.table_type || null,
      created_at: r.created_at || new Date().toISOString()
    }));

  if (toImport.length === 0) {
    console.log('All legacy reservations already imported. Nothing to do.');
    return;
  }

  const { error: insertError } = await supabaseAdmin.from('reservations').insert(toImport);

  if (insertError) {
    console.error('Failed to import legacy reservations:', insertError.message);
    return;
  }

  console.log(`Imported ${toImport.length} legacy reservation(s) from data/reservations.json.`);
  console.log('You can now safely delete backend/data/reservations.json (or keep it as a backup).');
}

async function run() {
  await createTable();
  await importLegacyReservations();
}

run();
