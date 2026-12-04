'use client';
// Rideau de passage (code de référence « overlay transition » fourni ; même famille que les relevés vidéo Koto) :
// 1. 0 → 1 s : un panneau noir monte depuis le bas (cubic-bezier(0.55, 0, 0.15, 1)) ; son contenu est révélé, pas
//    étiré. La ligne d'information monte de 100 px (cubic-bezier(0.4, 0, 0.2, 1)) : compteur « 000% » → « 100% »
//    (1 s, power1.out, à partir de 0,367 s, puis il passe en blanc), titre, et sous-titre à droite (desktop) ou
//    dessous (mobile, tablette).
// 2. Écran couvert : la nouvelle page est rendue dessous, écran noir immobile.
// 3. 0,283 s plus tard : le panneau part vers le haut pendant que la page arrive du bas, d'un seul mouvement
//    (1 s, cubic-bezier(0.65, 0, 0.45, 1)). La colonne de gauche apparaît en fondu (0,617 s, après 0,617 s).
// Utilisé pour ouvrir un projet depuis Work (et Services), et pour le bloc « Tous les projets » de l'accueil.
// Les mouvements passent par l'API Web Animations (compositeur). Rien si « réduire les animations » est actif.
import { useEffect } from 'react';
import { projectBySlug } from '@/content/projects';
import { work } from '@/content/work';
import { initGsap, reducedMotion, ScrollTrigger } from '@/lib/motion';
import { setNavigationInterceptor, useNav } from '@/lib/router';
import { resolve } from '@/lib/routes';
import s from './ProjectTransition.module.css';

const wait = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms));

/** Attend que la vue d'arrivée soit dans le DOM et, pour un projet, que sa couverture soit décodée (4 s au plus). */
async function pageReady(selector: string) {
  const t0 = performance.now();
  let view: HTMLElement | null = null;
  while (!view && performance.now() - t0 < 4000) {
    view = document.querySelector<HTMLElement>(`main ${selector}`);
    if (!view) await new Promise((r) => requestAnimationFrame(r));
  }
  const img = view?.querySelector<HTMLImageElement>('[data-cover] img');
  if (img && !img.complete) {
    await Promise.race([new Promise((r) => { img.addEventListener('load', r, { once: true }); img.addEventListener('error', r, { once: true }); }), wait(4000 - (performance.now() - t0))]);
  }
  return view;
}

export function ProjectTransition() {
  const { route } = useNav();

  // Dernier lien cliqué : une carte marquée data-fly (accueil) ouvre le projet en faisant voler son média.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a');
      last = a ? { el: a, t: performance.now() } : null;
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  useEffect(() => {
    let busy = false;
    setNavigationInterceptor((href, go) => {
      const to = resolve(href);
      if (document.documentElement.dataset.ptx === 'hero') return go(); // carte « à suivre » : sa propre transition
      if (busy) return;
      const from = last && performance.now() - last.t < 600 ? last.el : null;
      last = null;
      if (reducedMotion() || to.path === route.path) return go();
      // Lien marqué data-cover (bloc « Tous les projets ») : rideau vers Work.
      if (to.key === 'work' && from?.hasAttribute('data-cover')) {
        busy = true;
        run({ title: 'Work', sub: work.subtitle, selector: '[data-view="work"]' }, go).finally(() => { busy = false; });
        return;
      }
      if (to.key !== 'project' || !to.slug) return go();
      busy = true;
      const p = projectBySlug(to.slug)!;
      const src = from?.hasAttribute('data-fly') ? from.querySelector('img') : null;
      (src ? fly(to.slug, src, go) : run({ title: p.name, sub: p.summary, selector: `[data-project="${to.slug}"]` }, go)).finally(() => { busy = false; });
    });
    return () => setNavigationInterceptor(null);
  }, [route.path]);

  return null;
}

let last: { el: HTMLAnchorElement; t: number } | null = null;

const COVER = { duration: 1000, easing: 'cubic-bezier(0.55, 0, 0.15, 1)' };
const LIFT = { duration: 1000, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' };
const LEAVE = { duration: 1000, easing: 'cubic-bezier(0.65, 0, 0.45, 1)' };
const LEAVE_DELAY = 283;

async function run(label: { title: string; sub: string; selector: string }, go: () => void) {
  const gsap = initGsap();
  const root = document.documentElement;

  const el = document.createElement('div');
  el.className = s.ptx;
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `<div class="${s.panel}"><div class="${s.frame}"><div class="${s.line} t-over">`
    + `<span class="${s.pct}">000%</span><span class="${s.labels}"><span class="${s.name}"></span>`
    + `<span class="${s.sum}"></span></span></div></div></div>`;
  el.querySelector(`.${s.name}`)!.textContent = label.title;
  el.querySelector(`.${s.sum}`)!.textContent = label.sub;
  document.body.appendChild(el);
  const panel = el.firstElementChild as HTMLElement;
  const line = el.querySelector<HTMLElement>(`.${s.line}`)!;
  const pct = el.querySelector<HTMLElement>(`.${s.pct}`)!;
  root.dataset.ptx = 'cover';

  // 1 : recouvrement, ligne qui monte de 100 px, compteur puis passage en blanc.
  const cover = panel.animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)' }], { ...COVER, fill: 'forwards' });
  line.animate([{ transform: 'translate3d(0, 100px, 0)' }, { transform: 'translate3d(0, 0, 0)' }], LIFT);
  const count = { v: 0 };
  gsap.timeline({ delay: 0.367 })
    .to(count, { v: 100, duration: 1, ease: 'power1.out', onUpdate: () => { pct.textContent = `${String(Math.floor(count.v)).padStart(3, '0')}%`; } })
    .to(pct, { color: '#fff', duration: 0.167, ease: 'none' });

  // 2 : la nouvelle page est rendue une fois l'écran entièrement noir.
  await cover.finished;
  go();
  const view = await pageReady(label.selector);
  await wait(LEAVE_DELAY);
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

  // 3 : le panneau part en haut, la page arrive du bas, d'un seul mouvement ; colonne de gauche en fondu.
  window.scrollTo(0, 0);
  root.dataset.ptx = 'enter';
  const main = document.getElementById('contenu');
  const aside = view?.querySelector<HTMLElement>('aside');
  if (aside) aside.style.opacity = '0';
  if (main) main.style.willChange = 'transform';
  const moves = [panel.animate([{ transform: 'translate3d(0, 0, 0)' }, { transform: 'translate3d(0, -100%, 0)' }], { ...LEAVE, fill: 'forwards' })];
  if (main) moves.push(main.animate([{ transform: 'translate3d(0, 100vh, 0)' }, { transform: 'translate3d(0, 0, 0)' }], LEAVE));
  const fade = aside?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 617, delay: 617, easing: 'linear', fill: 'forwards' });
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

/** Même cadrage que la couverture d'arrivée : en mobile, une couverture paysage sans version portrait est contenue. */
function fitLikeCover(img: HTMLImageElement, slug: string) {
  const p = projectBySlug(slug);
  if (p && innerWidth < 834 && !p.coverMobile && p.cover.portraitFit === 'contain') img.style.objectFit = 'contain';
}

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
  fitLikeCover(img, opts.slug);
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
  const article = await pageReady(`[data-project="${opts.slug}"]`);
  window.scrollTo(0, 0);
  const aside = article?.querySelector<HTMLElement>('aside');
  aside?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: 'linear' });
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  el.remove();
  delete root.dataset.ptx;
  ScrollTrigger.refresh();
}

// Ouverture depuis une carte de l'accueil (code de référence « featured to project » fourni) :
// le média de la carte est cloné dans une couche fixe et s'étire jusqu'à la place exacte de la couverture
// du projet (1 s, cubic-bezier(0.65, 0, 0.35, 1)) pendant que la page s'efface (0,25 s). La page projet
// apparaît alors dessous : contenu et sommaire en fondu (0,667 s, décalages de 0,033 et 0,067 s) ;
// le clone disparaît 1 s plus tard en 0,167 s (image, pas de vidéo ici).
// Tablette : pas de sommaire, couverture à 82 px du haut. Mobile : couverture 4:5 plein écran, sans arrondi.
async function fly(slug: string, from: HTMLImageElement, go: () => void) {
  const root = document.documentElement;
  root.dataset.ptx = 'fly';
  const a = from.getBoundingClientRect();
  const b = coverRect();
  const radius = parseFloat(getComputedStyle(from).borderRadius) || parseFloat(getComputedStyle(from.closest('a') ?? from).borderRadius) || 4;
  const el = document.createElement('div');
  el.className = s.hero;
  el.setAttribute('aria-hidden', 'true');
  Object.assign(el.style, { left: '0px', top: '0px', width: `${b.width}px`, height: `${b.height}px`, transform: `translate3d(${b.left}px, ${b.top}px, 0)`, borderRadius: `${b.radius}px`, background: from.style.background || '#202020' });
  const img = document.createElement('img');
  img.src = from.currentSrc || from.src; img.alt = '';
  fitLikeCover(img, slug);
  el.appendChild(img);
  document.body.appendChild(el);
  from.style.opacity = '0';
  const main = document.getElementById('contenu');
  const out = main?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, easing: 'linear', fill: 'forwards' });
  await el.animate([
    { width: `${a.width}px`, height: `${a.height}px`, transform: `translate3d(${a.left}px, ${a.top}px, 0)`, borderRadius: `${radius}px` },
    { width: `${b.width}px`, height: `${b.height}px`, transform: `translate3d(${b.left}px, ${b.top}px, 0)`, borderRadius: `${b.radius}px` },
  ], { duration: 1000, easing: IN_OUT }).finished;

  go();
  const article = await pageReady(`[data-project="${slug}"]`);
  window.scrollTo(0, 0);
  const fade = (sel: string, delay: number) => article?.querySelectorAll<HTMLElement>(sel).forEach((n) =>
    n.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 667, delay, easing: 'linear', fill: 'backwards' }));
  fade('[data-fx=content]', 0);
  fade('[data-fx=title]', 0);
  fade('[data-fx=nav]', 33);
  fade('[data-fx=credits]', 67);
  out?.cancel();
  await el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 167, delay: 1000, easing: 'linear', fill: 'forwards' }).finished;
  el.remove();
  delete root.dataset.ptx;
  ScrollTrigger.refresh();
}
