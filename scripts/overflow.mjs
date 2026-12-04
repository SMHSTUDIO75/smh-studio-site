import { chromium } from '@playwright/test';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
const p = await b.newPage({ viewport: { width: 375, height: 812 } });
for (const path of process.argv.slice(2)) {
  await p.goto('http://localhost:4173' + path);
  const r = await p.evaluate(() => {
    const W = document.documentElement.clientWidth; const out = [];
    document.querySelectorAll('body *').forEach((el) => { const b = el.getBoundingClientRect(); if (b.right > W + 1 && b.width > 0) out.push(el.tagName + '.' + el.className + ' ' + Math.round(b.right)); });
    return [document.documentElement.scrollWidth, out.slice(0, 5)];
  });
  console.log(path, JSON.stringify(r));
}
await b.close();
