// Petit serveur statique pour tester l'export (node scripts/serve.mjs [dossier] [port]).
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';

const root = process.argv[2] || 'out';
const port = Number(process.argv[3] || 4173);
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.woff2': 'font/woff2', '.txt': 'text/plain', '.json': 'application/json', '.ico': 'image/x-icon' };

createServer(async (req, res) => {
  let p = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
  let f = join(root, p);
  try { if ((await stat(f)).isDirectory()) f = join(f, 'index.html'); } catch { f = join(root, '404.html'); res.statusCode = 404; }
  try {
    const body = await readFile(f);
    const range = req.headers.range;
    res.setHeader('Content-Type', types[extname(f)] || 'application/octet-stream');
    res.setHeader('Accept-Ranges', 'bytes');
    if (range && extname(f) === '.mp4') {
      const [a, b] = range.replace('bytes=', '').split('-');
      const start = Number(a), end = b ? Number(b) : body.length - 1;
      res.writeHead(206, { 'Content-Range': `bytes ${start}-${end}/${body.length}`, 'Content-Length': end - start + 1 });
      return res.end(body.subarray(start, end + 1));
    }
    res.end(body);
  } catch { res.statusCode = 404; res.end('404'); }
}).listen(port, () => console.log(`http://localhost:${port} -> ${root}`));
