// Captures des états de la barre, du menu et des widgets : node scripts/nav-shots.mjs [base]
import { chromium } from '@playwright/test';
const base = process.argv[2] || 'http://localhost:4173';
const out = 'test-results/nav';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const errors = [];
async function shoot(w, h, steps) {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`${w}: ${m.text()}`); });
  page.on('pageerror', (e) => errors.push(`${w}: ${e.message}`));
  for (const [name, fn] of steps) { await fn(page); await page.waitForTimeout(900); await page.screenshot({ path: `${out}/${name}-${w}.png` }); console.log(name, w); }
  await page.close();
}
const d = [
  ['home-top', async (p) => { await p.goto(base + '/', { waitUntil: 'networkidle' }); }],
  ['home-scrolled', async (p) => { await p.mouse.wheel(0, 500); }],
  ['home-menu', async (p) => { await p.click('button[aria-controls=menu-barre]'); }],
  ['menu-hover', async (p) => { await p.hover('#menu-barre a >> nth=1'); }],
  ['widgets', async (p) => { await p.keyboard.press('Escape'); await p.waitForTimeout(400); await p.click('button[aria-label="Afficher les widgets"] >> visible=true'); }],
  ['widgets-flip', async (p) => { await p.click('[aria-label^="Carte de visite"] >> visible=true'); }],
  ['project', async (p) => { await p.keyboard.press('Escape'); await p.goto(base + '/projets/irestore/', { waitUntil: 'networkidle' }); }],
];
await shoot(1440, 900, d);
await shoot(834, 1112, d.slice(0, 6));
await shoot(375, 812, [
  ['home-top', async (p) => { await p.goto(base + '/', { waitUntil: 'networkidle' }); }],
  ['menu', async (p) => { await p.click('button[aria-controls=menu-mobile]'); }],
  ['widgets', async (p) => { await p.click('button[aria-controls=menu-mobile]'); await p.waitForTimeout(500); await p.click('button[aria-label="Afficher les widgets"] >> visible=true'); }],
]);
console.log(errors.length ? errors.join('\n') : 'aucune erreur console');
await browser.close();
