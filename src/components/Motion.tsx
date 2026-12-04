'use client';
// Apparitions au scroll et parallaxes, remises à zéro à chaque changement de page.
// - Lignes (Koto) : grands textes .t-sec et [data-reveal=lines], ligne par ligne dans un masque.
// - Médias (enrichi) : images qui se révèlent en fondu et léger zoom arrière, dans leur cadre.
// - Parallaxe (Koto) : [data-parallax] > [data-parallax-media], le média glisse dans son cadre.
// Rien de tout cela si « réduire les animations » est actif.
import { useEffect } from 'react';
import { useNav } from '@/lib/router';
import { EASE, initGsap, motionLevel, reducedMotion, ScrollTrigger, SplitText } from '@/lib/motion';

// Comme chez Koto : l'animation se rejoue quand on remonte au-dessus de l'élément puis qu'on redescend
// (jouée en entrant par le bas, remise à zéro en ressortant par le bas).
const REPLAY = 'play none none reset';

const LINES = 'main .t-sec:not([data-reveal=off]), main [data-reveal=lines]';
const MEDIA = 'main img:not([data-reveal=off]):not([aria-hidden=true] img)';

export function Motion() {
  const { route } = useNav();
  useEffect(() => {
    if (reducedMotion()) return;
    const gsap = initGsap();
    const enrichi = motionLevel() === 'enrichi';
    let ctx: gsap.Context | undefined;
    const splits: SplitText[] = [];
    // On attend que la vue soit peinte et que les polices soient prêtes (le découpage en lignes en dépend).
    const raf = requestAnimationFrame(() => {
      document.fonts.ready.then(() => {
        ctx = gsap.context(() => {
          document.querySelectorAll<HTMLElement>(LINES).forEach((el) => {
            if (el.closest('[data-reveal-skip]')) return;
            const split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'rv-line' });
            splits.push(split);
            gsap.from(split.lines, {
              yPercent: 100, duration: 0.9, ease: EASE.quiet, stagger: 0.08,
              scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: REPLAY },
            });
          });
          if (enrichi) {
            document.querySelectorAll<HTMLImageElement>(MEDIA).forEach((img) => {
              if (img.closest('[data-reveal-skip], header, footer, [data-parallax]')) return;
              gsap.from(img, {
                opacity: 0, scale: 1.06, duration: 1.1, ease: EASE.quiet,
                // GSAP écrit « scale: none » en ligne : on nettoie à la fin pour laisser les zooms CSS au survol (page Work).
                clearProps: 'opacity,transform,scale,translate,rotate',
                scrollTrigger: { trigger: img.parentElement ?? img, start: 'top 92%', toggleActions: REPLAY },
              });
            });
          }
          // Blocs en cascade (Koto, bloc contact de l'accueil) : chaque ligne apparaît en fondu, l'une après l'autre.
          document.querySelectorAll<HTMLElement>('[data-reveal=stagger]').forEach((list) => {
            gsap.from(Array.from(list.children), {
              opacity: 0, duration: 0.6, ease: 'none', stagger: 0.15, clearProps: 'opacity',
              scrollTrigger: { trigger: list, start: 'top 80%', toggleActions: REPLAY },
            });
          });
          // Petite carte image (pied de page), relevé image par image sur Koto : elle grandit depuis
          // son coin bas gauche, sans fondu, avec un départ rapide qui ralentit (~0,6 s) ; son texte
          // (« Dites bonjour », email) apparaît ensuite en fondu.
          document.querySelectorAll<HTMLElement>('[data-reveal=pop]').forEach((el) => {
            const txt = el.querySelector('[data-reveal-text]');
            const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 98%', toggleActions: REPLAY } });
            tl.from(el, { scale: 0, transformOrigin: 'left bottom', duration: 0.6, ease: 'expo.out', clearProps: 'transform,scale,translate,rotate' });
            if (txt) tl.from(txt, { opacity: 0, duration: 0.3, ease: 'none', clearProps: 'opacity' }, 0.45);
          });
          document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((frame) => {
            const m = frame.querySelector('[data-parallax-media]');
            if (!m) return;
            // data-parallax-min : largeur sous laquelle le média reste fixe (bandeau 5:3 mobile/tablette, sans marge de course).
            if (frame.dataset.parallaxMin && innerWidth < Number(frame.dataset.parallaxMin)) return;
            // data-parallax="a,b" : course du média en % de sa hauteur (défaut -12 → 12).
            const [a, b] = (frame.dataset.parallax || '-12,12').split(',').map(Number);
            gsap.fromTo(m, { yPercent: a }, { yPercent: b, ease: 'none', scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true } });
          });
        });
        ScrollTrigger.refresh();
      });
    });
    return () => { cancelAnimationFrame(raf); ctx?.revert(); splits.forEach((s) => s.revert()); };
  }, [route.path]);
  return null;
}
