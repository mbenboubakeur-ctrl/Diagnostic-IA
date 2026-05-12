/* ================================================================
   supabase.js — Configuration et fonctions API Supabase
   Diagnostic IA responsable PME — Printemps numérique
================================================================ */

'use strict';

const SUPABASE_URL  = 'https://dsrtlzpmsyjinicilhvp.supabase.co';
const SUPABASE_KEY  = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRzcnRsenBtc3lqaW5pY2lsaHZwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzcyNDY2MTUsImV4cCI6MjA5MjgyMjYxNX0.HOZqtPzPDadSiSTsSAjKtb4XEi-fHq6WIAVdTPOnUj0';
const TABLE         = 'responses';

const HEADERS = {
  'Content-Type':  'application/json',
  'apikey':        SUPABASE_KEY,
  'Authorization': `Bearer ${SUPABASE_KEY}`,
  'Prefer':        'return=representation',
};

// ── Insérer une réponse ───────────────────────────────────────────
async function sbInsert(data) {
  const resp = await fetch(`${SUPABASE_URL}/rest/v1/${TABLE}`, {
    method:  'POST',
    headers: HEADERS,
    body:    JSON.stringify(data),
  });
  if (!resp.ok) {
    const err = await resp.text();
    throw new Error(`Supabase insert error ${resp.status}: ${err}`);
  }
  const json = await resp.json();
  return Array.isArray(json) ? json[0] : json;
}

// ── Mettre à jour une réponse (PATCH) ────────────────────────────
async function sbPatch(id, data) {
  const resp = await fetch(`${SUPABASE_URL}/rest/v1/${TABLE}?id=eq.${id}`, {
    method:  'PATCH',
    headers: HEADERS,
    body:    JSON.stringify(data),
  });
  if (!resp.ok) {
    const err = await resp.text();
    throw new Error(`Supabase patch error ${resp.status}: ${err}`);
  }
  const json = await resp.json();
  return Array.isArray(json) ? json[0] : json;
}

// ── Vérifier si un courriel existe déjà ──────────────────────────
async function sbEmailExists(email) {
  const resp = await fetch(
    `${SUPABASE_URL}/rest/v1/${TABLE}?email=eq.${encodeURIComponent(email)}&select=id&limit=1`,
    { headers: { 'apikey': SUPABASE_KEY, 'Authorization': `Bearer ${SUPABASE_KEY}` } }
  );
  if (!resp.ok) return false;
  const json = await resp.json();
  return Array.isArray(json) && json.length > 0;
}

// ── Récupérer toutes les réponses (admin) ─────────────────────────
async function sbGetAll() {
  let all  = [];
  let from = 0;
  const chunk = 1000;

  while (true) {
    const resp = await fetch(
      `${SUPABASE_URL}/rest/v1/${TABLE}?select=*&order=created_at.asc&offset=${from}&limit=${chunk}`,
      {
        headers: {
          'apikey':        SUPABASE_KEY,
          'Authorization': `Bearer ${SUPABASE_KEY}`,
          'Range-Unit':    'items',
        }
      }
    );
    if (!resp.ok) throw new Error(`Supabase select error ${resp.status}`);
    const json = await resp.json();
    if (!Array.isArray(json) || json.length === 0) break;
    all = all.concat(json);
    if (json.length < chunk) break;
    from += chunk;
  }
  return all;
}
