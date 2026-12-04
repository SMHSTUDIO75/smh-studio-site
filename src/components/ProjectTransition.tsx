'use client';
// Ouverture d'un projet, relevée image par image sur deux enregistrements Koto (60 i/s) :
// 1. 0 → 0,95 s : un panneau noir monte depuis le bas et recouvre la page (courbe ajustée sur les
//    relevés : cubic-bezier(0.45, 0, 0.2, 1)) ; l'en-tête reste visible.
// 2. La ligne d'information est dans le panneau : elle se découvre avec lui et remonte doucement
//    (5 % d'écran, 1 s). Compteur « 000% » → « 100% » de 0,25 à 1,2 s ; nom du projet ; résumé à droite.
// 3. 1,4 s (ou dès que la couverture est chargée, si c'est plus tard) : le panneau et sa ligne montent
//    d'un écran pendant que la page projet arrive du bas, d'un seul mouvement (0,85 s,
//    cubic-bezier(0.5, 0, 0.45, 1)).
// 4. 0,5 s après le début de ce mouvement, le sommaire de gauche apparaît en fondu (0,6 s).
// Fluidité : la page est rendue pendant que l'écran est noir et immobile ; les deux mouvements
// (transform seulement) passent par l'API Web Animations, jouée par le compositeur, à l'abri d'un
// fil principal occupé par le rendu ou le décodage des images.
// Désactivé si « réduire les animations » est actif : la navigation est alors directe.
import { useEffect } from 'react';
import { projectBySlug } from '@/content/projects';
import { initGsap, reducedMotion, ScrollTrigger } from '@/lib/motion';
import { setNavigationInterceptor, useNav } from '@/lib/router';
import { resolve } from '@/lib/routes';
import s from './ProjectTransition.module.css';

const wait = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms));

/** Attend que la vue du projet soit dans le DOM et que sa couverture soit décodée (4 s au plus). */
async function pageReady(slug: string) {
  const t0 = performance.now();
  let article: HTMLElement | null = null;
  while (!article && performance.now() - t0 < 4000) {
    article = document.querySelector<HTMLElement>(`main [data-project="${slug}"]`);
    if (!article) await new Promise((r) => requestAnimationFrame(r));
  }
  const img = article?.querySelector<HTMLImageElement>('[data-cover] img');
  if (img && !img.complete) {
    await Promise.race([new Promise((r) => { img.addEventListener('load', r, { once: true }); img.addEventListener('error', r, { once: true }); }), wait(4000 - (performance.now() - t0))]);
  }
  return article;
}

export function ProjectTransition() {
  const { route } = useNav();

  useEffect(() => {
    let busy = false;
    setNavigationInterceptor((href, go) => {
      const to = resolve(href);
      if (document.documentElement.dataset.ptx === 'hero') return go(); // carte « à suivre » : sa propre transition
      if (busy) return;
      if (to.key !== 'project' || !to.slug || reducedMotion() || to.path === route.path) return go();
      busy = true;
      run(to.slug, go).finally(() => { busy = false; });
    });
    return () => setNavigationInterceptor(null);
  }, [route.path]);

  return null;
}

const COVER = { duration: 950, easing: 'cubic-bezier(0.45, 0, 0.2, 1)' };
const ENTER = { duration: 850, easing: 'cubic-bezier(0.5, 0, 0.45, 1)' };
const ENTER_AT = 1400;

async function run(slug: string, go: () => void) {
  const gsap = initGsap();
  const p = projectBySlug(slug)!;
  const root = document.documentElement;
  const t0 = performance.now();

  const el = document.createElement('div');
  el.className = s.ptx;
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `<div class="${s.panel}"><div class="${s.line} t-over">`
    + `<span class="${s.pct}">000%</span><span class="${s.name}"></span>`
    + `<span class="${s.sum}"></span></div></div>`;
  el.querySelector(`.${s.name}`)!.textContent = p.name;
  el.querySelector(`.${s.sum}`)!.textContent = p.summary;
  document.body.appendChild(el);
  const panel = el.firstElementChild as HTMLElement;
  const line = panel.firstElementChild as HTMLElement;
  const pct = el.querySelector<HTMLElement>(`.${s.pct}`)!;
  root.dataset.ptx = 'cover';

  // 1 et 2 : recouvrement, ligne qui remonte, compteur.
  const cover = panel.animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)' }], { ...COVER, fill: 'forwards' });
  line.animate([{ transform: 'translate3d(0, 5vh, 0)' }, { transform: 'translate3d(0, 0, 0)' }], { duration: 1000, easing: 'cubic-bezier(0.25, 0.6, 0.3, 1)', fill: 'forwards' });
  const count = { v: 0 };
  gsap.to(count, { v: 100, duration: 0.95, delay: 0.25, ease: 'power1.out', onUpdate: () => { pct.textContent = `${String(Math.round(count.v)).padStart(3, '0')}%`; } });

  // La nouvelle page n'est rendue qu'une fois l'écran entièrement noir : aucun à-coup pendant la montée.
  await cover.finished;
  go();
  const article = await pageReady(slug);
  await wait(Math.max(0, ENTER_AT - (performance.now() - t0)));
  // Deux images pour que la page soit peinte avant de bouger.
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

  // 3 : le panneau et sa ligne montent d'un écran, la page arrive du bas, d'un seul mouvement.
  window.scrollTo(0, 0);
  root.dataset.ptx = 'enter';
  const main = document.getElementById('contenu');
  const aside = article?.querySelector<HTMLElement>('aside');
  if (aside) aside.style.opacity = '0';
  if (main) main.style.willChange = 'transform';
  const moves = [panel.animate([{ transform: 'translate3d(0, 0, 0)' }, { transform: 'translate3d(0, -100%, 0)' }], { ...ENTER, fill: 'forwards' })];
  if (main) moves.push(main.animate([{ transform: 'translate3d(0, 100vh, 0)' }, { transform: 'translate3d(0, 0, 0)' }], ENTER));
  // 4 : le sommaire en fondu.
  const fade = aside?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, delay: 500, easing: 'linear', fill: 'forwards' });
  await Promise.all(moves.map((a) => a.finished));
  el.remove();
  if (main) main.style.willChange = '';
  delete root.dataset.ptx;
  ScrollTrigger.refresh();
  if (fade && aside) { await fade.finished; aside.style.opacity = ''; fade.cancel(); }
}

// Clic sur la carte « à suivre » (code de référence fourni) : effet de pression (0,95 en 0,167 s, puis retour
// en 0,833 s), puis le média s'agrandit jusqu'à la place de la couverture du projet suivant (1 s,
// cubic-bezier(0.65, 0, 0.35, 1)) pendant que la page s'efface (0,25 s). La page suivante s'affiche sous
// le média, puis son sommaire apparaît en fondu.
const IN_OUT = 'cubic-bezier(0.65, 0, 0.35, 1)';

function coverRect() {
  const w = innerWidth, rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  if (w >= 1194) {
    const side = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--l-sidebar-open')) * rem || 20 * rem;
    const left = rem + side + rem, width = w - left - rem;
    return { left, top: rem, width, height: (width * 9) / 16, radius: 6 };
  }
  if (w >= 834) {
    const left = 0.5 * rem, width = w - rem;
    return { left, top: 5.125 * rem, width, height: (width * 9) / 16, radius: 6 };
  }
  return { left: 0, top: 0, width: w, height: (w * 5) / 4, radius: 0 };
}

export async function heroToProject(opts: { card: HTMLElement; media: HTMLElement; slug: string; src: string; bg?: string; fade: HTMLElement[]; navigate: () => void }) {
  const root = document.documentElement;
  if (reducedMotion() || root.dataset.ptx) { opts.navigate(); return; }
  root.dataset.ptx = 'hero';
  const { card, media } = opts;
  card.animate([{ transform: 'scale(1)' }, { transform: 'scale(0.95)' }], { duration: 167, easing: 'cubic-bezier(0.33, 0, 0, 1)' });
  await card.animate([{ transform: 'scale(0.95)' }, { transform: 'scale(1)' }], { duration: 833, delay: 167, easing: IN_OUT }).finished;

  const from = media.getBoundingClientRect();
  const to = coverRect();
  const el = document.createElement('div');
  el.className = s.hero;
  el.setAttribute('aria-hidden', 'true');
  Object.assign(el.style, { left: `${to.left}px`, top: `${to.top}px`, width: `${to.width}px`, height: `${to.height}px`, borderRadius: `${to.radius}px`, background: opts.bg ?? '#202020' });
  const img = document.createElement('img');
  img.src = opts.src; img.alt = '';
  el.appendChild(img);
  document.body.appendChild(el);
  media.style.opacity = '0';
  const sx = from.width / to.width, sy = from.height / to.height;
  opts.fade.forEach((f) => f.animate([{ opacity: getComputedStyle(f).opacity }, { opacity: 0 }], { duration: 250, easing: 'linear', fill: 'forwards' }));
  await el.animate([
    { transform: `translate3d(${from.left - to.left}px, ${from.top - to.top}px, 0) scale(${sx}, ${sy})`, borderRadius: `${4 / Math.min(sx, sy)}px` },
    { transform: 'translate3d(0, 0, 0) scale(1, 1)', borderRadius: `${to.radius}px` },
  ], { duration: 1000, easing: IN_OUT, fill: 'forwards' }).finished;

  // La page suivante s'affiche sous le média, qui disparaît une fois la vraie couverture peinte.
  opts.navigate();
  const article = await pageReady(opts.slug);
  window.scrollTo(0, 0);
  const aside = article?.querySelector<HTMLElement>('aside');
  aside?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: 'linear' });
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  el.remove();
  delete root.dataset.ptx;
  ScrollTrigger.refresh();
}
