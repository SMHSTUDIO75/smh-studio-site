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

// Titres de section (title-component.html) : statiques, comme sur Profil. Le découpage en lignes reste disponible via data-reveal=lines.
const LINES = 'main [data-reveal=lines]';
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
          // Lignes du bloc contact (code de référence fourni) : elles sortent de l'ombre l'une après l'autre,
          // liées au scroll dans les deux sens, de « moitié du bloc entrée » à « 108 px après son bas ».
          document.querySelectorAll<HTMLElement>('[data-reveal=stagger]').forEach((list) => {
            gsap.fromTo(Array.from(list.children), { opacity: 0 }, {
              opacity: 1, duration: 0.8, ease: 'power1.out', stagger: 0.15,
              scrollTrigger: { trigger: list, start: 'bottom-=50% bottom', end: 'bottom+=108px bottom', scrub: true },
            });
          });
          // Liste qui apparaît une seule fois (about-values.html) : fondu 0,8 s, power2.out, 0,15 s entre chaque élément,
          // quand le haut de la liste atteint le milieu de l'écran.
          document.querySelectorAll<HTMLElement>('[data-reveal=fade-list]').forEach((list) => {
            gsap.fromTo(Array.from(list.children), { opacity: 0 }, {
              opacity: 1, duration: 0.8, ease: 'power2.out', stagger: 0.15,
              scrollTrigger: { trigger: list, start: 'top 50%', toggleActions: 'play none none none' },
            });
          });
          // Étiquettes qui jaillissent (footer-contact.html, link-widget.html) : l'étiquette grandit depuis son coin bas gauche (0,6 s),
          // puis à 0,5 s le contenu monte de 10 px en fondu ; la vignette [data-reveal-thumb] passe de ronde à carrée (link widget).
          // Pied de page : apparaît quand son bas arrive à 40 px du bas de l'écran, disparaît d'un coup quand on remonte
          // au-dessus de l'endroit où elle entre, et rejoue ensuite. Ailleurs (carte fixe de la page Contact) : une fois, dès qu'elle est visible.
          document.querySelectorAll<HTMLElement>('[data-reveal=pop]').forEach((el) => {
            const txt = el.querySelectorAll('[data-reveal-text]');
            const thumb = el.querySelector('[data-reveal-thumb]');
            const ease = el.dataset.popEase || 'pop';
            const box = el.parentElement?.closest('[data-pop-box]') as HTMLElement | null ?? el;
            gsap.set(el, { opacity: 0, pointerEvents: 'none' });
            let shown = false;
            const show = () => {
              if (shown) return; shown = true;
              const tl = gsap.timeline();
              tl.set(el, { opacity: 1, pointerEvents: 'auto' });
              tl.fromTo(el, { scale: 0 }, { scale: 1, transformOrigin: 'left bottom', duration: 0.6, ease: 'pop', clearProps: 'transform,scale,translate,rotate' });
              tl.fromTo(txt, { y: 10 }, { y: 0, duration: 0.5, ease, clearProps: 'transform,translate' }, 0.5);
              tl.fromTo(txt, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'none', clearProps: 'opacity' }, 0.5);
              if (thumb) tl.fromTo(thumb, { borderRadius: '1.5rem', scale: 0.95 }, { borderRadius: '0.125rem', scale: 1, duration: 0.5, ease, clearProps: 'borderRadius,transform,scale' }, 0.5);
            };
            const hide = () => { if (!shown) return; shown = false; gsap.killTweensOf([el, ...Array.from(txt), ...(thumb ? [thumb] : [])]); gsap.set(el, { opacity: 0, pointerEvents: 'none' }); };
            if (el.closest('footer')) {
              ScrollTrigger.create({ trigger: box, start: 'bottom-=40px bottom', onEnter: show });
              ScrollTrigger.create({ trigger: box, start: 'top bottom', onLeaveBack: hide });
            } else {
              ScrollTrigger.create({ trigger: el, start: 'top 98%', once: true, onEnter: show });
            }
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
