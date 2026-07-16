import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL;
const anonKey = process.env.SUPABASE_ANON_KEY;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !anonKey || !serviceKey) {
  console.error('Supabase env vars missing; aborting');
  process.exit(1);
}

const supabaseAdmin = createClient(supabaseUrl, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false }
});
const supabaseAnon = createClient(supabaseUrl, anonKey, {
  auth: { autoRefreshToken: false, persistSession: false }
});
const API_BASE = 'http://localhost:5000/api';

async function ensureBucket() {
  try {
    await supabaseAdmin.storage.createBucket('party-banners', { public: true });
    console.log('Ensured storage bucket "party-banners" exists.');
  } catch (error) {
    if (error?.status === 409 || error?.message?.includes('already exists')) {
      console.log('Bucket already exists.');
      return;
    }
    console.warn('Bucket create warning:', error.message || error);
  }
}

async function createUser(email, password, role) {
  const { data, error } = await supabaseAdmin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { role }
  });

  if (error) {
    throw new Error(`Create user failed (${role}): ${error.message || JSON.stringify(error)}`);
  }

  return { id: data.user.id, email, password };
}

async function signIn(email, password) {
  const { data, error } = await supabaseAnon.auth.signInWithPassword({ email, password });
  if (error) {
    throw new Error(`Sign-in failed for ${email}: ${error.message || JSON.stringify(error)}`);
  }
  if (!data.session?.access_token) {
    throw new Error(`No access token returned for ${email}`);
  }
  return data.session.access_token;
}

async function requestApi(method, path, token, body) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  });
  const json = await res.json().catch(() => ({}));
  return { res, json };
}

async function deleteUser(userId) {
  try {
    if (supabaseAdmin.auth.admin?.deleteUser) {
      await supabaseAdmin.auth.admin.deleteUser(userId);
    } else {
      await supabaseAdmin.from('profiles').delete().eq('id', userId);
    }
  } catch (error) {
    console.warn('Could not delete test user:', error.message || error);
  }
}

async function run() {
  const timestamp = Date.now();
  const adminEmail = `e2e_admin_${timestamp}@example.com`;
  const managerEmail = `e2e_manager_${timestamp}@example.com`;
  const password = `TestPass!${timestamp}`;

  let adminToken;
  let managerToken;
  let createdParty;
  let adminUser;
  let managerUser;

  try {
    console.log('Ensuring storage bucket exists...');
    await ensureBucket();

    console.log('Creating admin user...');
    adminUser = await createUser(adminEmail, password, 'admin');
    console.log('Admin user created:', adminUser.id);

    console.log('Creating manager user...');
    managerUser = await createUser(managerEmail, password, 'manager');
    console.log('Manager user created:', managerUser.id);

    console.log('Signing in manager...');
    managerToken = await signIn(managerEmail, password);
    console.log('Manager token acquired.');

    console.log('Signing in admin...');
    adminToken = await signIn(adminEmail, password);
    console.log('Admin token acquired.');

    console.log('Uploading media as manager...');
    const tinyPngBase64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR4nGNgYAAAAAMAASsJTYQAAAAASUVORK5CYII=';
    const upload = await requestApi('POST', '/parties/upload-banner', managerToken, {
      fileName: `e2e_${timestamp}.png`,
      fileType: 'image/png',
      data: tinyPngBase64
    });
    if (!upload.res.ok) throw new Error(`Upload failed: ${JSON.stringify(upload.json)}`);
    console.log('Upload succeeded:', upload.json.url);

    console.log('Creating party as manager...');
    const createPayload = {
      title_en: `E2E Manager Created ${timestamp}`,
      title_de: `E2E Manager Created ${timestamp}`,
      description_en: 'Automated E2E manager create',
      description_de: 'Automated E2E manager create',
      event_date: new Date().toISOString().slice(0, 10),
      event_time: '20:00 - 02:00',
      price: '€0',
      location: 'Test Venue',
      dress_code: 'Casual',
      special_offers: 'None',
      vip_table: 'No',
      media_url: upload.json.url,
      media_type: 'image/png',
      published: true
    };
    const create = await requestApi('POST', '/parties', managerToken, createPayload);
    if (!create.res.ok) throw new Error(`Create party failed: ${JSON.stringify(create.json)}`);
    createdParty = create.json;
    console.log('Party created:', createdParty.id);

    console.log('Fetching party list to confirm creation...');
    const list = await requestApi('GET', '/parties');
    if (!list.res.ok) throw new Error('Failed to fetch public parties');
    const found = Array.isArray(list.json) && list.json.some((item) => item.id === createdParty.id);
    if (!found) throw new Error('Created party not visible in public list');
    console.log('Public party list contains created event.');

    console.log('Updating party as manager...');
    const updatePayload = {
      title_en: `E2E Manager Updated ${timestamp}`,
      title_de: `E2E Manager Updated ${timestamp}`,
      description_en: 'Updated by manager',
      description_de: 'Updated by manager',
      event_date: createdParty.event_date || createPayload.event_date,
      event_time: createdParty.event_time || createPayload.event_time,
      price: '€10',
      location: 'Updated Venue',
      dress_code: 'Smart Casual',
      special_offers: 'Updated offer',
      vip_table: 'Yes',
      media_url: createdParty.media_url,
      media_type: createdParty.media_type,
      published: true
    };
    const update = await requestApi('PUT', `/parties/${createdParty.id}`, managerToken, updatePayload);
    if (!update.res.ok) throw new Error(`Update party failed: ${JSON.stringify(update.json)}`);
    console.log('Party updated successfully.');

    console.log('Verifying updated party details...');
    const listAfterUpdate = await requestApi('GET', '/parties');
    if (!listAfterUpdate.res.ok) throw new Error('Failed to fetch party list after update');
    const updatedParty = Array.isArray(listAfterUpdate.json) && listAfterUpdate.json.find((item) => item.id === createdParty.id);
    if (!updatedParty) throw new Error('Updated party not found in public list');
    if (updatedParty.price !== '€10') throw new Error('Updated party price did not persist');
    console.log('Update confirmed in public list.');

    console.log('Checking manager delete permission is blocked...');
    const managerDelete = await requestApi('DELETE', `/parties/${createdParty.id}`, managerToken);
    if (managerDelete.res.ok) {
      throw new Error('Manager should not be allowed to delete party');
    }
    if (![403, 401].includes(managerDelete.res.status)) {
      throw new Error(`Expected forbidden for manager delete, got ${managerDelete.res.status}`);
    }
    console.log('Manager delete correctly blocked.');

    console.log('Deleting party as admin...');
    const adminDelete = await requestApi('DELETE', `/parties/${createdParty.id}`, adminToken);
    if (!adminDelete.res.ok) throw new Error(`Admin delete failed: ${JSON.stringify(adminDelete.json)}`);
    console.log('Admin delete succeeded.');

    console.log('Confirming party removal from public list...');
    const listAfterDelete = await requestApi('GET', '/parties');
    if (!listAfterDelete.res.ok) throw new Error('Failed to fetch public parties after delete');
    const stillExists = Array.isArray(listAfterDelete.json) && listAfterDelete.json.some((item) => item.id === createdParty.id);
    if (stillExists) throw new Error('Deleted party still appears in public list');
    console.log('Party removed from public list.');

    console.log('E2E test completed successfully.');
  } catch (err) {
    console.error('E2E test error:', err.message || err);
    process.exit(2);
  } finally {
    if (adminUser) await deleteUser(adminUser.id);
    if (managerUser) await deleteUser(managerUser.id);
  }
}

run();
