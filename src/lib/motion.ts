'use client';
// Réglages communs des animations (GSAP 3.15 : ScrollTrigger et SplitText, gratuits depuis la 3.13).
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { CustomEase } from 'gsap/CustomEase';

let ready = false;
export function initGsap() {
  if (ready || typeof window === 'undefined') return gsap;
  gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);
  CustomEase.create('quiet', 'M0,0 C0.15,0 0.15,1 1,1');
  CustomEase.create('quietExit', 'M0,0 C0.85,0 0.85,1 1,1');
  CustomEase.create('kline', 'M0,0 C0.2,0 0,1 1,1');
  CustomEase.create('pop', 'M0,0 C0,0.34 0.08,0.99 1,1');
  CustomEase.create('soft', 'M0,0 C0.04,0.07 0.1,0.98 1,1');
  // contact-widget.html : échelle du bloc Contact (0,6 s) et montée du texte et du bouton (0,5 s).
  CustomEase.create('cwReveal', 'M0,0 C0,0.73 0.41,1 1,1');
  CustomEase.create('cwText', 'M0,0 C0,0.23 0,1 1,1');
  ready = true;
  return gsap;
}

/** Courbes du design system (tokens --ease-quiet / --ease-quiet-exit), déclarées avec CustomEase. */
export const EASE = { quiet: 'quiet', quietExit: 'quietExit' };

export const reducedMotion = () => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Niveau d'animation : « koto » (strict, relevé sur Koto) ou « enrichi » (apparitions en plus). Défaut : enrichi. */
export type MotionLevel = 'koto' | 'enrichi';
export function motionLevel(): MotionLevel {
  try { return (localStorage.getItem('smh-motion') as MotionLevel) || 'enrichi'; } catch { return 'enrichi'; }
}

export { gsap, ScrollTrigger, SplitText };
