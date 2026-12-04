import type { NextConfig } from 'next';

// Deux sorties statiques :
// - « site » (défaut) : une page HTML par route, liens /work/, /profil/… (dépôt GitHub, hébergement classique) ;
// - « artifact » (SMH_TARGET=artifact) : une seule page, routage par #ancre et chemins relatifs,
//   pour l'aperçu privé sur claude.ai qui ne transmet que les ancres simples.
const artifact = process.env.SMH_TARGET === 'artifact';

const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  assetPrefix: artifact ? '.' : undefined,
  env: {
    NEXT_PUBLIC_TARGET: artifact ? 'artifact' : 'site',
  },
};

export default config;
