// Génère src/styles/tokens.css depuis design-system/tokens.json (copie exacte du design system).
// Les px deviennent des rem (16 px = 1 rem) pour que la mise à l'échelle au-delà de 1728 px s'applique partout.
import { readFileSync, writeFileSync } from 'node:fs';

const src = JSON.parse(readFileSync(new URL('../design-system/tokens.json', import.meta.url), 'utf8'));
const rem = (v) => (typeof v === 'string' && /^-?[\d.]+px$/.test(v) ? `${parseFloat(v) / 16}rem` : v);
const ref = (v) => (typeof v === 'string' ? v.replace(/\{([\w.-]+)\}/g, (_, n) => `var(--c-${n})`) : v);
const css = (n) => n.replace(/\./g, '_');
const out = ['/* Fichier généré par scripts/tokens.mjs. Ne pas modifier à la main. */', ':root {'];

for (const t of src.color.tokens) out.push(`  --c-${css(t.name)}: ${ref(t.value)};`);
for (const g of src.type.groups)
  for (const s of g.styles) {
    const n = css(s.name);
    out.push(`  --t-${n}-size: ${rem(s.fontSize)};`, `  --t-${n}-lh: ${s.lineHeight};`, `  --t-${n}-weight: ${s.fontWeight};`, `  --t-${n}-ls: ${s.letterSpacing};`);
  }
for (const k of ['spacing', 'radius', 'blur', 'layout', 'size', 'zIndex', 'duration', 'easing']) {
  const prefix = { spacing: '', radius: '', blur: '', layout: 'l-', size: 's-', zIndex: '', duration: '', easing: '' }[k];
  for (const t of src[k].tokens) {
    const keepPx = k === 'zIndex' || k === 'duration' || t.name === 'root-scale' || /columns/.test(t.name);
    out.push(`  --${prefix}${css(t.name)}: ${keepPx ? t.value : rem(t.value)};`);
  }
}
out.push('}');
for (const t of src.breakpoint.tokens) out.push(`/* ${t.name}: ${t.value} (${t.usage}) */`);
writeFileSync(new URL('../src/styles/tokens.css', import.meta.url), out.join('\n') + '\n');
console.log('tokens.css :', out.length, 'lignes');
