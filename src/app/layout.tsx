import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { RouterProvider } from "@/lib/router";
import { SkipLink } from "@/components/SkipLink";
import { Motion } from "@/components/Motion";
import { PageCurtain } from "@/components/PageCurtain";
import { ProjectTransition } from "@/components/ProjectTransition";
import { Cursor } from "@/components/Cursor";
import '@/styles/globals.css';

// BDO Grotesk variable (fichier de la maquette), servie localement.
const bdo = localFont({
  src: '../../public/media/00edb3d9495acf4117f2eb90a2882b42.woff2',
  weight: '300 900',
  style: 'normal',
  display: 'swap',
  variable: '--font-bdo',
});

export const metadata: Metadata = {
  title: { default: 'SMH STUDIO, independent brand design', template: '%s · SMH STUDIO' },
  description: 'Branding, direction artistique, interfaces UI/UX. Studio indépendant basé à Paris.',
  robots: { index: false, follow: false }, // prototype
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#060606' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className={bdo.variable}>
      <body>
        <RouterProvider>
          <SkipLink />
          <Header />
          <main id="contenu" tabIndex={-1}>{children}</main>
          <Footer />
          <Motion />
          <PageCurtain />
          <ProjectTransition />
          <Cursor />
        </RouterProvider>
      </body>
    </html>
  );
}
