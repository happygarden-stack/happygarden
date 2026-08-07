/**
 * Run this script once to create the popups table in Supabase.
 * Usage: node scripts/add-popups-table.js
 *
 * NOTE: Supabase's JS client cannot run arbitrary DDL unless an "execute_sql"
 * RPC function has been created in your project (see partyModel's sibling
 * script add-capacity-columns.js for the same caveat). If the RPC call below
 * fails or is unavailable, run the SQL block manually in the Supabase
 * dashboard SQL editor instead.
 */
import { supabaseAdmin } from '../config/supabase.js';

const CREATE_TABLE_SQL = `
CREATE TABLE IF NOT EXISTS popups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title_de TEXT NOT NULL,
  title_en TEXT NOT NULL,
  description_de TEXT DEFAULT '',
  description_en TEXT DEFAULT '',
  media_url TEXT,
  media_type TEXT,
  link_url TEXT,
  active_from TIMESTAMPTZ,
  active_until TIMESTAMPTZ,
  published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_popups_published ON popups (published);
CREATE INDEX IF NOT EXISTS idx_popups_active_window ON popups (active_from, active_until);
`;

const STORAGE_BUCKET_NOTE = `
-- Also create a public storage bucket named "popup-media" in the
-- Supabase dashboard (Storage > New bucket > public), mirroring the
-- existing "party-banners" bucket used for party media uploads.
`;

async function run() {
  console.log('Creating popups table...');

  const { error } = await supabaseAdmin.rpc('execute_sql', { sql: CREATE_TABLE_SQL });

  if (error) {
    console.log('RPC execute_sql not available or failed:', error.message);
    console.log('\nPlease run the following SQL manually in the Supabase SQL editor:\n');
    console.log(CREATE_TABLE_SQL);
    console.log(STORAGE_BUCKET_NOTE);
    return;
  }

  console.log('Done. popups table created (or already existed).');
  console.log(STORAGE_BUCKET_NOTE);
}

run();
