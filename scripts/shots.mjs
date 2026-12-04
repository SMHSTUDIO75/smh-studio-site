// Captures pleine page aux 7 largeurs de référence : node scripts/shots.mjs <url-base> <chemins…>
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';

const base = process.argv[2] || 'http://localhost:4173';
const paths = process.argv.slice(3).length ? process.argv.slice(3) : ['/'];
const widths = (process.env.WIDTHS || '375,768,834,1024,1194,1440,1728').split(',').map(Number);
const out = process.env.OUT || 'test-results/shots';
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome' });
for (const w of widths) {
  const page = await browser.newPage({ viewport: { width: w, height: w < 834 ? 812 : w < 1194 ? 1112 : 900 }, reducedMotion: process.env.REDUCED ? 'reduce' : 'no-preference' });
  for (const p of paths) {
    await page.goto(base + p, { waitUntil: 'networkidle' });
    await page.evaluate(async () => {
      await document.fonts.ready;
      for (let y = 0; y < document.body.scrollHeight; y += innerHeight / 2) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
      scrollTo(0, 0);
      await Promise.race([Promise.all([...document.images].filter((i) => i.offsetParent).map((i) => (i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; })))), new Promise((r) => setTimeout(r, 3000))]);
    });
    const name = `${out}/${(p.replace(/[^\w]+/g, '_') || 'home').replace(/^_|_$/g, '') || 'home'}-${w}.png`;
    await page.screenshot({ path: name, fullPage: !process.env.VIEWPORT_ONLY });
    console.log(name);
  }
  await page.close();
}
await browser.close();
