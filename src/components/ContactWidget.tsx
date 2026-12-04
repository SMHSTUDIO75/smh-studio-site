'use client';
// Bloc Contact (contact-widget.html, appliqué à la lettre).
// .slot = emplacement fixe, jamais transformé : c'est lui qu'on mesure. .wrap = ce qui s'anime (échelle 0 → 1 depuis le coin bas gauche).
// Apparition quand le bas de l'emplacement arrive à 38 px sous le bas de l'écran (ou en bout de page s'il est visible) ;
// disparition instantanée quand il est entièrement sorti par le bas, puis l'animation rejoue en redescendant.
// Copie : libellé « Copier » au survol (souris) ; au tap, le libellé s'ouvre et se referme avec la coche après 2 s.
import { useEffect, useRef, useState } from 'react';
import { site } from '@/content/site';
import { media } from '@/lib/media';
import { initGsap, reducedMotion } from '@/lib/motion';
import { useNav } from '@/lib/router';
import s from './ContactWidget.module.css';

const SHOW_OFFSET = 38;
const COPIED_MS = 2000;

const IconCopy = () => <svg viewBox="0 0 10 10" fill="none" aria-hidden="true"><rect x="3.9" y="3.9" width="4" height="4" stroke="currentColor" /><path d="M6 2H2V6" stroke="currentColor" /></svg>;
const IconCheck = () => <svg viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M8.37134 2.72168L3.87611 7.77881L1.6285 5.5312" stroke="currentColor" /></svg>;

async function copyText(value: string) {
  try { await navigator.clipboard.writeText(value); return; } catch { /* repli ci-dessous */ }
  const ta = document.createElement('textarea');
  ta.value = value; ta.setAttribute('readonly', '');
  ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
  document.body.appendChild(ta); ta.select();
  try { document.execCommand('copy'); } catch { /* rien à faire */ }
  ta.remove();
}

export function ContactWidget({ className }: { className?: string }) {
  const slotRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const { route } = useNav();

  useEffect(() => {
    const slot = slotRef.current;
    if (!slot) return;
    const gsap = initGsap();
    const q = <T extends Element>(c: string) => slot.querySelector<T>(`.${c}`)!;
    const wrap = q<HTMLElement>(s.wrap), card = q<HTMLButtonElement>(s.card), text = q<HTMLElement>(s.text), btn = q<HTMLElement>(s.btn);
    const label = q<HTMLElement>(s.hoverLabel), labelText = q<HTMLElement>(s.hoverText);
    const reduce = reducedMotion();

    let visible = false;
    let tl: gsap.core.Timeline | null = null;
    let hovered = false;
    let resetTimer = 0;

    const show = () => {
      visible = true;
      tl?.kill();
      if (reduce) {
        gsap.set(wrap, { scale: 1, opacity: 1, pointerEvents: 'auto' });
        gsap.set([text, btn], { y: 0, opacity: 1 });
        return;
      }
      gsap.set(wrap, { scale: 0, opacity: 1, pointerEvents: 'auto' });
      gsap.set([text, btn], { y: 10, opacity: 0 });
      tl = gsap.timeline()
        .to(wrap, { scale: 1, duration: 0.6, ease: 'cwReveal' }, 0)
        .to([text, btn], { y: 0, duration: 0.5, ease: 'cwText' }, 0.5)
        .to([text, btn], { opacity: 1, duration: 0.5, ease: 'none' }, 0.5);
    };

    const expandLabel = () => {
      gsap.killTweensOf([label, labelText]);
      gsap.fromTo(label, { width: label.offsetWidth }, { width: labelText.scrollWidth, duration: 0.25, ease: 'power2.out', onComplete: () => { label.style.width = 'auto'; } });
      gsap.to(labelText, { opacity: 1, duration: 0.167, delay: 0.083, ease: 'none' });
      card.classList.add(s.isHover);
    };
    const collapseLabel = (instant: boolean) => {
      gsap.killTweensOf([label, labelText]);
      card.classList.remove(s.isHover);
      if (instant) { gsap.set(label, { width: 0 }); gsap.set(labelText, { opacity: 0 }); return; }
      gsap.fromTo(label, { width: label.offsetWidth }, { width: 0, duration: 0.2, ease: 'power1.out' });
      gsap.to(labelText, { opacity: 0, duration: 0.167, ease: 'none' });
    };

    const hide = () => {
      visible = false;
      tl?.kill(); tl = null;
      gsap.set(wrap, { scale: 0, opacity: 0, pointerEvents: 'none' });
      gsap.set([text, btn], { y: 10, opacity: 0 });
      collapseLabel(true);
    };

    const check = () => {
      // On mesure l'emplacement (jamais transformé), pas l'élément animé.
      const r = slot.getBoundingClientRect();
      if (!r.width && !r.height) return; // emplacement masqué (display: none à cette taille)
      const vh = window.innerHeight;
      const atPageEnd = Math.ceil(window.scrollY + vh) >= document.documentElement.scrollHeight - 1;
      if (!visible && (r.bottom <= vh + SHOW_OFFSET || (atPageEnd && r.top < vh))) show();
      else if (visible && r.top > vh) hide();
    };

    let ticking = false, raf = 0;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      raf = requestAnimationFrame(() => { ticking = false; check(); });
    };

    const onEnter = (e: PointerEvent) => { if (e.pointerType !== 'mouse') return; hovered = true; expandLabel(); };
    const onLeave = (e: PointerEvent) => { if (e.pointerType !== 'mouse') return; hovered = false; collapseLabel(false); };
    const onClick = async (e: MouseEvent) => {
      if (!visible) return;
      const pt = (e as PointerEvent).pointerType;
      const touch = !!pt && pt !== 'mouse';
      await copyText(site.email);
      setCopied(true);
      if (touch || !hovered) expandLabel(); // sans souris : le libellé s'affiche au tap
      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        setCopied(false);
        if (!hovered) collapseLabel(false);
      }, COPIED_MS);
    };

    gsap.set(wrap, { scale: 0, opacity: 0, pointerEvents: 'none' });
    gsap.set([text, btn], { y: 10, opacity: 0 });
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    addEventListener('load', check);
    card.addEventListener('pointerenter', onEnter);
    card.addEventListener('pointerleave', onLeave);
    card.addEventListener('click', onClick);
    check();

    return () => {
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onScroll);
      removeEventListener('load', check);
      card.removeEventListener('pointerenter', onEnter);
      card.removeEventListener('pointerleave', onLeave);
      card.removeEventListener('click', onClick);
      cancelAnimationFrame(raf);
      window.clearTimeout(resetTimer);
      tl?.kill();
      gsap.killTweensOf([wrap, text, btn, label, labelText]);
      gsap.set([wrap, text, btn, label, labelText], { clearProps: 'all' });
      card.classList.remove(s.isHover);
    };
    // Le pied de page reste monté d'une page à l'autre : on repart de zéro à chaque changement de page.
  }, [route.path]);

  return (
    <div ref={slotRef} className={`${s.slot} ${className ?? ''}`} data-contact-widget>
      <div className={s.wrap}>
        <button className={s.card} type="button" aria-label={`Copier l’adresse e-mail ${site.email}`}>
          <span className={s.media}>
            <img src={media(site.footerImage.id)} alt="" loading="lazy" decoding="async" />
            <span className={s.overlay}>
              <span className={s.row}>
                <span className={s.text}>
                  <span className={`${s.mono} ${s.label} t-over`}>Dites bonjour</span>
                  <span className={`${s.mono} ${s.email} t-over`}>{site.email}</span>
                </span>
                <span className={s.btn}>
                  <span className={s.btnBg} />
                  <span className={s.btnInner}>
                    <span className={s.hoverLabel}><span className={s.hoverText}><span className={`${s.mono} t-over`}>Copier</span></span></span>
                    <span className={s.icon}>{copied ? <IconCheck /> : <IconCopy />}</span>
                  </span>
                </span>
              </span>
            </span>
          </span>
        </button>
      </div>
      <span className="sr-only" aria-live="polite">{copied ? 'Adresse copiée' : ''}</span>
    </div>
  );
}
