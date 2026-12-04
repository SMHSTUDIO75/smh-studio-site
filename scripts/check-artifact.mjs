// Vérifie l'aperçu « artifact » : chaque ancre affiche sa vue, sans erreur console ni requête en échec.
import { chromium } from '@playwright/test';
const base = process.argv[2] ?? 'http://localhost:4174/';
const hashes = ['#accueil', '#work', '#projet-irestore', '#projet-cercle-jules-ferry', '#projet-kilira', '#profil', '#services--marque', '#contact', '#mentions-legales', '#confidentialite', '#introuvable'];
const b = await chromium.launch({ executablePath: process.env.CHROME ?? '/usr/bin/google-chrome' });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
const errs = [];
p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
p.on('requestfailed', (r) => errs.push('ÉCHEC ' + r.url()));
p.on('response', (r) => { if (r.status() >= 400) errs.push(r.status() + ' ' + r.url()); });
p.on('pageerror', (e) => errs.push('JS ' + e.message));
await p.goto(base + '#accueil');
for (const h of hashes) {
  await p.evaluate((x) => { location.hash = x; }, h);
  await p.waitForTimeout(400);
  const t = await p.evaluate(() => (document.querySelector('main h1')?.textContent ?? '').trim().slice(0, 40));
  console.log(h.padEnd(28), '→', t);
}
console.log(errs.length ? 'Erreurs :\n' + errs.join('\n') : 'Aucune erreur console ni requête en échec.');
await b.close();
