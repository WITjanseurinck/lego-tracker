#!/usr/bin/env node
// Bol-bron: haalt de broninformatie op voor bol-producten die op de wachtrij staan (data/bol-wachtrij.json),
// zodat ze daarna als nieuw product in de catalogus kunnen: EAN, titel, omschrijving, foto, specificaties,
// categorie en beste aanbieding, in het Nederlands en het Frans (bol.com/be).
// Draait in de dagelijkse prijsronde (scripts/prijsronde.sh) en mag die nooit doen mislukken.
// Gebruik: BOL_CLIENT_ID=... BOL_CLIENT_SECRET=... node scripts/bol-bron.mjs [--opnieuw]
//
// Wachtrij: { "items": [ { "bolId": "9300000123456789", "title": "titel van de swipe-kaart", "added": "JJJJ-MM-DD" } ] }
// Resultaat: data/bol-bron.json, { "<bolId>": { status, fetchedAt, ean, nl: {...}, fr: {...} } }
//   status "ok": gevonden; "geen-match": de zoekopdracht gaf dit bol-ID niet terug (na 3 pogingen blijft het zo);
//   "fout": technische fout, wordt bij de volgende ronde opnieuw geprobeerd.
// Het script is identiek in alle vijf de affiliate-repo's.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const QUEUE = path.join(root, 'data/bol-wachtrij.json');
const OUT = path.join(root, 'data/bol-bron.json');
const BASE = 'https://api.bol.com/marketing/catalog/v1';
const again = process.argv.includes('--opnieuw');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

if (!fs.existsSync(QUEUE)) { console.log('bol-bron: geen wachtrij, niets te doen.'); process.exit(0); }
const queue = JSON.parse(fs.readFileSync(QUEUE, 'utf8')).items ?? [];
const out = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : {};
const todo = queue.filter((q) => {
  const o = out[q.bolId];
  if (!o || again) return true;
  if (o.status === 'fout') return true;
  if (o.status === 'geen-match') return (o.tries ?? 1) < 3;
  return false;
});
if (!todo.length) { console.log(`bol-bron: wachtrij ${queue.length}, niets nieuw.`); process.exit(0); }

const { BOL_CLIENT_ID: id, BOL_CLIENT_SECRET: secret } = process.env;
if (!id || !secret) { console.error('bol-bron: BOL_CLIENT_ID en BOL_CLIENT_SECRET ontbreken, niets opgehaald.'); process.exit(0); }

let token = null, until = 0;
async function getToken() {
  if (token && Date.now() < until) return token;
  const res = await fetch('https://login.bol.com/token?grant_type=client_credentials', {
    method: 'POST',
    headers: { Authorization: 'Basic ' + Buffer.from(`${id}:${secret}`).toString('base64'), Accept: 'application/json', 'Content-Length': '0' },
  });
  if (!res.ok) throw new Error(`token: HTTP ${res.status}`);
  const j = await res.json();
  token = j.access_token;
  until = Date.now() + Math.max(30, (j.expires_in ?? 299) - 30) * 1000;
  return token;
}

let last = 0;
async function api(p, params, lang) {
  const wait = last + 150 - Date.now();
  if (wait > 0) await sleep(wait);
  last = Date.now();
  const url = new URL(BASE + p);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, String(v));
  for (let attempt = 1; attempt <= 4; attempt++) {
    const res = await fetch(url, { headers: { Authorization: `Bearer ${await getToken()}`, Accept: 'application/json', 'Accept-Language': lang } });
    if (res.status === 429 || res.status >= 500) { await sleep(1000 * attempt * attempt); continue; }
    if (res.status === 404 || res.status === 406) return null;
    if (!res.ok) { const e = new Error(`${p}: HTTP ${res.status} ${(await res.text()).slice(0, 200)}`); e.status = res.status; throw e; }
    return res.json();
  }
  throw new Error(`${p}: blijft mislukken`);
}

const clean = (t) => String(t ?? '').replace(/…$/, '').replace(/[^\p{L}\p{N} .,'&+-]+/gu, ' ').replace(/\s+/g, ' ').trim();
function terms(title) {
  const words = clean(title).split(' ');
  const list = [words.slice(0, 12).join(' ').slice(0, 80), words.slice(0, 6).join(' '), words.slice(0, 3).join(' ')];
  return [...new Set(list.filter(Boolean))];
}

async function findEan(item) {
  for (const term of terms(item.title)) {
    for (const country of ['BE', 'NL']) {
      const j = await api('/products/search', { 'search-term': term, 'country-code': country, 'page-size': 50 }, 'nl');
      const hit = j?.results?.find((r) => String(r.bolProductId) === String(item.bolId) || String(r.url ?? '').includes(`/${item.bolId}/`));
      if (hit?.ean) return String(hit.ean);
    }
  }
  return null;
}

// Volledige productinfo; valt terug op minder include-parameters als de API er een weigert.
const FLAGS = [
  { 'include-image': true, 'include-offer': true, 'include-rating': true, 'include-specifications': true, 'include-categories': true },
  { 'include-image': true, 'include-offer': true, 'include-rating': true, 'include-specifications': true },
  { 'include-image': true, 'include-offer': true },
];
async function product(ean, lang) {
  let lastErr;
  for (const flags of FLAGS) {
    try { return await api(`/products/${ean}`, { 'country-code': 'BE', ...flags }, lang); }
    catch (e) { lastErr = e; if (e.status !== 400) throw e; }
  }
  throw lastErr;
}

const now = new Date().toISOString();
const stats = { ok: 0, geenMatch: 0, fout: 0 };
for (const item of todo) {
  const prev = out[item.bolId];
  try {
    const ean = prev?.ean ?? await findEan(item);
    if (!ean) {
      out[item.bolId] = { status: 'geen-match', tries: (prev?.status === 'geen-match' ? (prev.tries ?? 1) : 0) + 1, fetchedAt: now, title: item.title };
      stats.geenMatch++;
      continue;
    }
    const nl = await product(ean, 'nl-BE');
    const fr = await product(ean, 'fr-BE').catch(() => null);
    if (!nl) { out[item.bolId] = { status: 'geen-match', tries: 3, ean, fetchedAt: now, title: item.title, reden: 'product niet gevonden op EAN' }; stats.geenMatch++; continue; }
    out[item.bolId] = { status: 'ok', fetchedAt: now, ean, nl, fr };
    stats.ok++;
  } catch (e) {
    out[item.bolId] = { status: 'fout', fetchedAt: now, title: item.title, fout: e.message.slice(0, 300) };
    stats.fout++;
    if (String(e.message).startsWith('token')) break;
  }
}

fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
console.log(`bol-bron: ${todo.length} opgezocht, ${stats.ok} gevonden, ${stats.geenMatch} zonder match, ${stats.fout} fouten.`);
