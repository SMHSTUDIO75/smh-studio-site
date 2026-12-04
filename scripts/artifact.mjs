// Prépare l'aperçu « artifact » : une seule page (routage par ancre) et ses fichiers, tous en chemins relatifs.
// Entrée : out/ (build SMH_TARGET=artifact). Sortie : out-artifact/ (index.html, _next/, media/).
import { cpSync, existsSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';

const src = 'out', dst = 'out-artifact';
rmSync(dst, { recursive: true, force: true });
mkdirSync(dst);
for (const f of ['index.html', '_next', 'media']) cpSync(join(src, f), join(dst, f), { recursive: true });

// Les url(./_next/...) des feuilles CSS sont relatives au fichier CSS : on les recalcule.
const walk = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
let fixed = 0;
for (const file of walk(join(dst, '_next')).filter((p) => p.endsWith('.css'))) { // (avant renommage)
  const css = readFileSync(file, 'utf8');
  const up = relative(dirname(file), dst) || '.';
  const out = css.replace(/url\((["']?)\.?\/_next\//g, (_, q) => { fixed++; return `url(${q}${up}/_next/`; });
  if (out !== css) writeFileSync(file, out);
}
// claude.ai réserve les noms commençant par « _ » : _next/ devient next/, et les manifestes
// du routeur « pages » (inutilisés par l'App Router) sont retirés.
renameSync(join(dst, '_next'), join(dst, 'next'));
for (const d of readdirSync(join(dst, 'next', 'static'))) {
  const p = join(dst, 'next', 'static', d);
  if (readdirSync(p).every((n) => n.startsWith('_'))) rmSync(p, { recursive: true });
}
let renamed = 0;
for (const file of walk(dst).filter((p) => /\.(html|js|css)$/.test(p))) {
  const t = readFileSync(file, 'utf8');
  const o = t.replace(/_next\//g, () => { renamed++; return 'next/'; });
  if (o !== t) writeFileSync(file, o);
}
const bad = walk(dst).filter((p) => relative(dst, p).split('/').some((seg) => seg.startsWith('_')));
if (bad.length) { console.error('Chemins réservés restants :', bad); process.exit(1); }
console.log(`${renamed} références _next/ réécrites`);

// Contrôle : aucun chemin absolu restant dans index.html.
const html = readFileSync(join(dst, 'index.html'), 'utf8');
const abs = html.match(/(?:src|href)="\/(?!\/)[^"]*"/g) ?? [];
console.log(`out-artifact prêt : ${walk(dst).length} fichiers, ${fixed} url CSS corrigées, ${abs.length} chemins absolus dans index.html`);
if (abs.length) console.log(abs.slice(0, 10).join('\n'));
if (!existsSync(join(dst, 'media'))) process.exit(1);
