// Médias de la maquette, copiés tels quels dans public/media/<id>.<ext> (voir sync/assets-map.txt).
// En sortie « artifact », les chemins deviennent relatifs (./media/…).
const EXT: Record<string, string> = {
  '00edb3d9495acf4117f2eb90a2882b42': 'woff2',
  b3507a9e06fae84f011d765b7b6b95c8: 'mp4',
  '2c8bc736ef11ac7166b805337b37ab8f': 'jpg',
  dd20f1a81cfdd01924bd1dc6e3ea3bdb: 'jpg',
  fa05c3e5df777a0b1418b5fa48466630: 'jpg',
};

const base = process.env.NEXT_PUBLIC_TARGET === 'artifact' ? '.' : '';

/** Chemin public d'un média de la maquette à partir de son identifiant (/_blob/<id> dans les planches). */
export function media(id: string): string {
  return `${base}/media/${id}.${EXT[id] ?? 'webp'}`;
}
