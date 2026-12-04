'use client';
// Ouverture d'un projet, relevée image par image sur la vidéo Koto (60 i/s) :
// 1. 0–0,35 s : un panneau noir monte depuis le bas et recouvre la page (l'en-tête reste visible).
// 2. dès 0,2 s : une ligne d'information monte dans son masque au milieu de l'écran :
//    compteur « 000% » → « 100% » (≈ 1 s, départ rapide), nom du projet, phrase résumé à droite.
// 3. ≈ 1,2 s, une fois la couverture du projet chargée : la ligne et le panneau montent d'un écran
//    pendant que la page projet arrive du bas, d'un seul mouvement (0,85 s, courbe « quiet »).
// 4. Le sommaire de gauche apparaît ensuite en fondu (0,4 s). Le reste de la page est déjà là, figé.
// Désactivé si « réduire les animations » est actif : la navigation est alors directe.
import { useEffect } from 'react';
import { projectBySlug } from '@/content/projects';
import { EASE, initGsap, reducedMotion, ScrollTrigger } from '@/lib/motion';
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
      if (busy) return;
      if (to.key !== 'project' || !to.slug || reducedMotion() || to.path === route.path) return go();
      busy = true;
      run(to.slug, go).finally(() => { busy = false; });
    });
    return () => setNavigationInterceptor(null);
  }, [route.path]);

  return null;
}

async function run(slug: string, go: () => void) {
  const gsap = initGsap();
  const p = projectBySlug(slug)!;
  const root = document.documentElement;

  const el = document.createElement('div');
  el.className = s.ptx;
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `<div class="${s.panel}"><div class="${s.line} t-over">`
    + `<span class="${s.mask}"><span class="${s.pct}">000%</span></span>`
    + `<span class="${s.mask}"><span class="${s.name}"></span></span>`
    + `<span class="${s.mask} ${s.sumWrap}"><span class="${s.sum}"></span></span></div></div>`;
  el.querySelector(`.${s.name}`)!.textContent = p.name;
  el.querySelector(`.${s.sum}`)!.textContent = p.summary;
  document.body.appendChild(el);
  const panel = el.firstElementChild as HTMLElement;
  const texts = el.querySelectorAll<HTMLElement>(`.${s.mask} > span`);
  const pct = el.querySelector<HTMLElement>(`.${s.pct}`)!;
  root.dataset.ptx = 'cover';

  // 1 et 2 : recouvrement, ligne d'information, compteur.
  const count = { v: 0 };
  const intro = gsap.timeline();
  intro.fromTo(panel, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.35, ease: 'power2.in' }, 0);
  intro.from(texts, { yPercent: 110, duration: 0.45, ease: 'expo.out' }, 0.2);
  intro.to(count, { v: 100, duration: 0.95, ease: 'power1.out', onUpdate: () => { pct.textContent = `${String(Math.round(count.v)).padStart(3, '0')}%`; } }, 0.25);

  await wait(360);
  go();
  const [article] = await Promise.all([pageReady(slug), intro.then()]);
  const main = document.getElementById('contenu');
  const aside = article?.querySelector<HTMLElement>('aside');

  // 3 : la ligne et le panneau montent d'un écran, la page arrive du bas, d'un seul mouvement.
  window.scrollTo(0, 0);
  root.dataset.ptx = 'enter';
  const vh = innerHeight;
  const out = gsap.timeline();
  if (aside) gsap.set(aside, { opacity: 0 });
  out.fromTo(panel, { y: 0 }, { y: -vh, duration: 0.85, ease: EASE.quiet }, 0);
  if (main) out.fromTo(main, { y: vh }, { y: 0, duration: 0.85, ease: EASE.quiet, clearProps: 'transform' }, 0);
  // 4 : le sommaire en fondu.
  if (aside) out.to(aside, { opacity: 1, duration: 0.4, ease: 'none', clearProps: 'opacity' }, 0.8);
  await out.then();
  el.remove();
  delete root.dataset.ptx;
  ScrollTrigger.refresh();
}
