#!/usr/bin/env node
// standaard: v4
// Dagelijkse wacht op de prijsronde. Draait elke ochtend via .github/workflows/prijswacht.yml.
// Dit bestand is identiek in alle vijf de repo's, net als check-standard.mjs.
//
// De wacht faalt als:
//   - de laatste commit "Prijzen ..." ouder is dan MAX_UUR (standaard 26 uur), of
//   - de site (SITE_URL) niet met HTTP 200 antwoordt.
// Een mislukte geplande run in GitHub Actions geeft een mail van GitHub.
// Zo valt ook een ronde op die zonder foutcode stopt maar niets schrijft.
//
// Gebruik: SITE_URL=https://voorbeeld.be node scripts/prijswacht.mjs

import { execSync } from 'node:child_process';
import fs from 'node:fs';

const MAX_UUR = Number(process.env.MAX_UUR || 26);
const site = process.env.SITE_URL;
const problemen = [];
const regels = [];

let laatste = '';
try {
  laatste = execSync("git log -1 --grep='^Prijzen' --format=%cI", { encoding: 'utf8' }).trim();
} catch {}

if (!laatste) {
  problemen.push('Geen commit "Prijzen ..." gevonden in de opgehaalde geschiedenis.');
} else {
  const uur = (Date.now() - Date.parse(laatste)) / 36e5;
  regels.push(`Laatste prijsronde: ${laatste} (${uur.toFixed(1)} uur geleden)`);
  if (uur > MAX_UUR) {
    problemen.push(
      `De laatste prijsronde is ${Math.round(uur)} uur oud (grens: ${MAX_UUR} uur). ` +
        'Kijk in Coolify bij ops-prijsronde, tabblad Scheduled Tasks, naar de log van de laatste run.',
    );
  }
}

if (site) {
  try {
    const r = await fetch(site, { redirect: 'follow', signal: AbortSignal.timeout(20000) });
    regels.push(`${site}: HTTP ${r.status}`);
    if (r.status !== 200) problemen.push(`${site} antwoordt met HTTP ${r.status}. Kijk in Coolify naar de laatste deploy.`);
  } catch (e) {
    problemen.push(`${site} antwoordt niet (${e.message}). Kijk in Coolify naar de app en de server.`);
  }
} else {
  problemen.push('SITE_URL ontbreekt in de workflow.');
}

const verslag = [
  problemen.length ? '## Prijswacht: er is iets mis' : '## Prijswacht: in orde',
  '',
  ...problemen.map((p) => `- ${p}`),
  ...(problemen.length ? [''] : []),
  ...regels.map((r) => `- ${r}`),
  '',
].join('\n');

console.log(verslag);
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, verslag);
process.exit(problemen.length ? 1 : 0);
