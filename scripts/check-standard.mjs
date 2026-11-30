#!/usr/bin/env node
// standaard: v4
// Controleert of deze repo de standaard voor de affiliate-sites volgt
// (projectdocument "Standaard tech stack voor de vijf affiliate-sites").
// Dit bestand is identiek in alle vijf de repo's. Pas het aan in buildthatset en kopieer het daarna naar de andere vier.
//
// Gebruik: node scripts/check-standard.mjs [--strict]
//   Fouten breken de standaard en geven exitcode 1.
//   Waarschuwingen zijn toegelaten tijdens de overgang (zoals oude variabelenamen als terugval).
//   --strict maakt van elke waarschuwing een fout.

import fs from 'node:fs';
import path from 'node:path';

const STANDARD_VERSION = 4;
const ASTRO_VERSION = '5.18.2';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const strict = process.argv.includes('--strict');
const errors = [];
const warnings = [];

const rel = (p) => path.join(root, p);
const exists = (p) => fs.existsSync(rel(p));
const read = (p) => fs.readFileSync(rel(p), 'utf8');

// 1. Verplichte bestanden
const required = [
  'package.json',
  'package-lock.json',
  'Dockerfile',
  'nginx.conf',
  'README.md',
  'data/products.json',
  'data/history.json',
  'scripts/refresh-bol.mjs',
  'scripts/refresh-amazon.mjs',
  'scripts/prijsronde.sh',
  'scripts/check-standard.mjs',
  'scripts/prijswacht.mjs',
  '.github/workflows/prijswacht.yml',
];
for (const f of required) if (!exists(f)) errors.push(`Ontbreekt: ${f}`);

// Amazon-prijzen: in data/amazon.json, of als aanbiedingen in data/products.json: shop "amazon" (Maison Coquine,
// Kaoru) of de korte vorm "s": "anl" / "abe" (voiturebalai).
if (!exists('data/amazon.json')) {
  const inProducts = exists('data/products.json') && /"shop"\s*:\s*"amazon"|"s"\s*:\s*"a(nl|be)"/.test(read('data/products.json'));
  if (!inProducts) errors.push('Ontbreekt: data/amazon.json (of Amazon-aanbiedingen in data/products.json)');
}

// Prijswacht (v4): elke ochtend een geplande run met het adres van de site.
if (exists('.github/workflows/prijswacht.yml')) {
  const wf = read('.github/workflows/prijswacht.yml');
  if (!/cron:/.test(wf)) errors.push('prijswacht.yml: geen schema (cron)');
  if (!/node scripts\/prijswacht\.mjs/.test(wf)) errors.push('prijswacht.yml: roept scripts/prijswacht.mjs niet aan');
  if (!/SITE_URL:\s*https:\/\//.test(wf)) errors.push('prijswacht.yml: SITE_URL ontbreekt');
}

// 2. Oude plaatsen die weg moeten
const oldPlaces = {
  'web': 'code in web/ (Next.js-opzet)',
  'src/data/products.json': 'prijzen horen in data/products.json',
  'src/data/amazon.json': 'Amazon-prijzen horen in data/amazon.json',
  'data/bol': 'bol-data hoort in data/products.json en data/history.json',
  'data/manual': 'handmatige prijzen horen in data/amazon.json',
};
for (const [p, why] of Object.entries(oldPlaces)) if (exists(p)) errors.push(`Oude plaats ${p}: ${why}`);

// 3. package.json
if (exists('package.json')) {
  const pkg = JSON.parse(read('package.json'));
  const deps = { ...pkg.dependencies, ...pkg.devDependencies };
  if (!deps.astro) errors.push('package.json: astro ontbreekt');
  else if (deps.astro !== ASTRO_VERSION) errors.push(`package.json: astro staat op "${deps.astro}", de standaard is ${ASTRO_VERSION} (vast, zonder ^)`);
  if (deps.next) errors.push('package.json: next hoort er niet in');
  if (pkg.type !== 'module') errors.push('package.json: "type": "module" ontbreekt');
  const scripts = pkg.scripts || {};
  const wanted = {
    dev: 'astro dev',
    build: 'astro build',
    preview: 'astro preview',
    'refresh:bol': 'node scripts/refresh-bol.mjs',
    'refresh:amazon': 'node scripts/refresh-amazon.mjs',
    'check:standard': 'node scripts/check-standard.mjs',
  };
  for (const [name, cmd] of Object.entries(wanted)) {
    if (!scripts[name]) errors.push(`package.json: script "${name}" ontbreekt`);
    else if (scripts[name] !== cmd) warnings.push(`package.json: script "${name}" is "${scripts[name]}", de standaard is "${cmd}"`);
  }
}

// 4. Dockerfile
if (exists('Dockerfile')) {
  const df = read('Dockerfile');
  const must = [
    [/^FROM node:22-alpine AS build/m, 'build in node:22-alpine'],
    [/^FROM nginx:1\.27-alpine/m, 'serveren met nginx:1.27-alpine'],
    [/^EXPOSE 80$/m, 'poort 80'],
    [/^HEALTHCHECK /m, 'healthcheck op de homepage'],
    [/^RUN npm ci/m, 'installeren met npm ci'],
  ];
  for (const [re, what] of must) if (!re.test(df)) errors.push(`Dockerfile: ${what} ontbreekt`);
  for (const v of ['SITE_URL', 'GTM_ID', 'NOINDEX']) {
    if (!new RegExp(`^ARG ${v}$`, 'm').test(df)) errors.push(`Dockerfile: ARG ${v} ontbreekt`);
  }
}

// 5. Prijshistoriek: { "<id>": [ { "d": "JJJJ-MM-DD", "p": 32.7 } ] }
if (exists('data/history.json')) {
  try {
    const h = JSON.parse(read('data/history.json'));
    if (typeof h !== 'object' || Array.isArray(h) || h === null) throw new Error('geen object');
    let bad = 0;
    for (const points of Object.values(h)) {
      if (!Array.isArray(points)) { bad++; continue; }
      for (const pt of points) {
        if (!pt || !/^\d{4}-\d{2}-\d{2}$/.test(pt.d) || typeof pt.p !== 'number') { bad++; break; }
      }
    }
    if (bad) errors.push(`data/history.json: ${bad} reeks(en) in een ander formaat dan { "d": "JJJJ-MM-DD", "p": getal }`);
  } catch (e) {
    errors.push(`data/history.json is geen geldige historiek (${e.message})`);
  }
}

// 6. prijsronde.sh: het enige instappunt voor ops-prijsronde
if (exists('scripts/prijsronde.sh')) {
  const sh = read('scripts/prijsronde.sh');
  if (!/node scripts\/refresh-bol\.mjs/.test(sh)) errors.push('prijsronde.sh: roept refresh-bol.mjs niet aan');
  if (!/node scripts\/refresh-amazon\.mjs/.test(sh)) warnings.push('prijsronde.sh: roept refresh-amazon.mjs niet aan');
  if (!/_BOL_CLIENT_ID/.test(sh)) errors.push('prijsronde.sh: zet <SITE>_BOL_CLIENT_ID niet om naar BOL_CLIENT_ID');
  if (!/^set -e$/m.test(sh)) errors.push('prijsronde.sh: "set -e" ontbreekt');
}

// 7. Geen GitHub-workflows voor prijzen: die ronde draait in ops-prijsronde
const wfDir = '.github/workflows';
if (exists(wfDir)) {
  for (const f of fs.readdirSync(rel(wfDir))) {
    const body = read(path.join(wfDir, f));
    if (/refresh[-:](bol|amazon)|fetch-bol|bol-refresh|amazon-refresh|refresh-prices/i.test(body)) {
      errors.push(`GitHub-workflow ${f} ververst prijzen; dat hoort alleen in ops-prijsronde`);
    }
  }
}

// 8. Variabelenamen
const codeFiles = [];
const walk = (dir) => {
  if (!exists(dir)) return;
  for (const e of fs.readdirSync(rel(dir), { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (!['node_modules', 'dist', '.astro'].includes(e.name)) walk(p); }
    else if (/\.(mjs|js|ts|astro|sh|py)$/.test(e.name) && p !== 'scripts/check-standard.mjs') codeFiles.push(p);
  }
};
walk('src'); walk('scripts'); walk('tools');
const oldNames = {
  PUBLIC_AMAZON_TAG: 'AMAZON_TAG_BE / AMAZON_TAG_NL',
  AMAZON_PARTNER_TAG_BE: 'AMAZON_TAG_BE',
  AMAZON_PARTNER_TAG_NL: 'AMAZON_TAG_NL',
  AMAZON_TAG: 'AMAZON_TAG_BE / AMAZON_TAG_NL',
  PUBLIC_BOL_SITE_ID: 'BOL_SITE_ID',
};
for (const f of codeFiles) {
  const body = read(f);
  for (const [old, now] of Object.entries(oldNames)) {
    const re = new RegExp(`(process\\.env|import\\.meta\\.env)\\.${old}\\b|\\$\\{?${old}\\b`);
    if (re.test(body)) {
      const usesNew = now.split(' / ').some((n) => body.includes(n));
      const msg = `${f}: oude variabelenaam ${old}, de standaard is ${now}`;
      if (usesNew) warnings.push(`${msg} (staat er als terugval, mag weg zodra Coolify is aangepast)`);
      else errors.push(msg);
    }
  }
}

// 9. Versie van dit script
const self = read('scripts/check-standard.mjs');
const m = self.match(/^\/\/ standaard: v(\d+)$/m);
if (!m || Number(m[1]) !== STANDARD_VERSION) errors.push('check-standard.mjs: versieregel klopt niet');

// Uitslag
const site = exists('package.json') ? JSON.parse(read('package.json')).name : path.basename(root);
console.log(`Standaard v${STANDARD_VERSION} voor ${site}`);
for (const e of errors) console.log(`  FOUT  ${e}`);
for (const w of warnings) console.log(`  LET OP  ${w}`);
const failed = errors.length > 0 || (strict && warnings.length > 0);
console.log(failed
  ? `Niet in orde: ${errors.length} fout(en), ${warnings.length} waarschuwing(en).`
  : `In orde${warnings.length ? `, met ${warnings.length} waarschuwing(en)` : ''}.`);
process.exit(failed ? 1 : 0);
