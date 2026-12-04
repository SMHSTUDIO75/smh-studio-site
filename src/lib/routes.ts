// Table des routes : chemin canonique du site <-> ancre de l'aperçu « artifact ».
// L'aperçu sur claude.ai ne transmet que des ancres simples (#work), d'où cette correspondance.
import { projects } from '@/content/projects';

export type RouteKey =
  | 'home' | 'work' | 'profil' | 'services' | 'contact'
  | 'project' | 'mentions-legales' | 'confidentialite' | 'not-found';

export type Route = { key: RouteKey; path: string; slug?: string; section?: string; label: string };

const STATIC: { key: RouteKey; path: string; label: string }[] = [
  { key: 'home', path: '/', label: 'Accueil' },
  { key: 'work', path: '/work/', label: 'Work' },
  { key: 'profil', path: '/profil/', label: 'Profil' },
  { key: 'services', path: '/services/', label: 'Services' },
  { key: 'contact', path: '/contact/', label: 'Contact' },
  { key: 'mentions-legales', path: '/mentions-legales/', label: 'Légal' },
  { key: 'confidentialite', path: '/confidentialite/', label: 'Vie privée' },
];

const norm = (p: string) => {
  let s = p.split('?')[0];
  if (!s.startsWith('/')) s = '/' + s;
  if (!s.endsWith('/')) s += '/';
  return s;
};

/** Résout un chemin (« /services/#marque ») en route. */
export function resolve(href: string): Route {
  const [rawPath, section] = href.split('#');
  const path = norm(rawPath || '/');
  const hit = STATIC.find((r) => r.path === path);
  if (hit) return { ...hit, section: section || undefined };
  const m = path.match(/^\/projets\/([\w-]+)\/$/);
  if (m && projects.some((p) => p.slug === m[1])) {
    const p = projects.find((x) => x.slug === m[1])!;
    return { key: 'project', path, slug: p.slug, label: p.name, section: section || undefined };
  }
  return { key: 'not-found', path, label: 'Erreur 404' };
}

/** Chemin -> ancre de l'aperçu. « /services/#marque » -> « #services--marque ». */
export function toHash(href: string): string {
  if (href.startsWith('#') || /^(mailto:|tel:|https?:)/.test(href)) return href;
  const r = resolve(href);
  const base = r.key === 'home' ? 'accueil' : r.key === 'project' ? `projet-${r.slug}` : r.key === 'not-found' ? 'introuvable' : r.key;
  return '#' + base + (r.section ? `--${r.section}` : '');
}

/** Ancre de l'aperçu -> chemin canonique. */
export function fromHash(hash: string): string {
  const h = hash.replace(/^#/, '');
  if (!h || h === 'accueil') return '/';
  const [base, section] = h.split('--');
  const suffix = section ? `#${section}` : '';
  if (base.startsWith('projet-')) return `/projets/${base.slice(7)}/${suffix}`;
  if (base === 'introuvable') return '/introuvable/';
  return `/${base}/${suffix}`;
}

export const projectPath = (slug: string) => `/projets/${slug}/`;
