'use client';
// Couche de navigation unique pour les deux sorties (site Next.js / aperçu à ancres).
// Toutes les navigations internes passent par <Link> ou useNavigate() : c'est le point
// d'accroche des transitions de page (rideau, vol du média) ajoutées à l'étape 5.
import NextLink from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { createContext, useCallback, useContext, useEffect, useState, type AnchorHTMLAttributes, type MouseEvent, type ReactNode } from 'react';
import { fromHash, resolve, toHash, type Route } from './routes';

export const IS_ARTIFACT = process.env.NEXT_PUBLIC_TARGET === 'artifact';

type Nav = { route: Route; navigate: (href: string) => void };
const Ctx = createContext<Nav | null>(null);

type Interceptor = (href: string, go: () => void) => void;
let interceptor: Interceptor | null = null;
/** Les transitions s'enregistrent ici pour envelopper la navigation. */
export function setNavigationInterceptor(fn: Interceptor | null) {
  interceptor = fn;
}

function scrollToSection(section?: string) {
  if (section) {
    const el = document.getElementById(section);
    if (el) return el.scrollIntoView();
  }
  window.scrollTo(0, 0);
}

function SiteRouter({ children }: { children: ReactNode }) {
  const pathname = usePathname() || '/';
  const router = useRouter();
  const navigate = useCallback(
    (href: string) => {
      const go = () => router.push(href, { scroll: true });
      interceptor ? interceptor(href, go) : go();
    },
    [router],
  );
  return <Ctx.Provider value={{ route: resolve(pathname), navigate }}>{children}</Ctx.Provider>;
}

function HashRouter({ children }: { children: ReactNode }) {
  const [path, setPath] = useState('/');
  useEffect(() => {
    const sync = () => {
      const p = fromHash(window.location.hash);
      setPath(p);
      requestAnimationFrame(() => scrollToSection(resolve(p).section));
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  const navigate = useCallback((href: string) => {
    const go = () => {
      const h = toHash(href);
      if (h === window.location.hash || (h === '#accueil' && !window.location.hash)) {
        setPath(fromHash(h));
        scrollToSection(resolve(href).section);
      } else window.location.hash = h;
    };
    interceptor ? interceptor(href, go) : go();
  }, []);
  return <Ctx.Provider value={{ route: resolve(path), navigate }}>{children}</Ctx.Provider>;
}

export function RouterProvider({ children }: { children: ReactNode }) {
  return IS_ARTIFACT ? <HashRouter>{children}</HashRouter> : <SiteRouter>{children}</SiteRouter>;
}

export function useNav(): Nav {
  const v = useContext(Ctx);
  if (!v) throw new Error('useNav hors de RouterProvider');
  return v;
}

const isInternal = (href: string) => href.startsWith('/') && !href.startsWith('//');

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

/** Lien interne ou externe. Les liens internes passent par la navigation (et ses transitions). */
export function Link({ href, onClick, children, ...rest }: LinkProps) {
  const ctx = useContext(Ctx);
  if (!isInternal(href)) return <a href={href} onClick={onClick} {...rest}>{children}</a>;
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    ctx?.navigate(href);
  };
  if (IS_ARTIFACT) return <a href={toHash(href)} onClick={handle} {...rest}>{children}</a>;
  return <NextLink href={href} onClick={handle} {...rest}>{children}</NextLink>;
}
