/** Défilement doux jusqu'à une section, arrêt 60 px sous le haut de l'écran (relevé koto.com/about).
 *  N'écrit pas l'ancre dans l'URL : l'aperçu s'en sert pour le routage. Instantané si « réduire les animations ». */
export function scrollToId(id: string, offset = 60) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: reduce ? 'auto' : 'smooth' });
}
