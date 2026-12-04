'use client';
/** Lien d'évitement : déplace le focus sans toucher à l'ancre (l'aperçu route sur l'ancre). */
export function SkipLink() {
  return (
    <a href="#contenu" className="skip" onClick={(e) => { e.preventDefault(); const m = document.getElementById('contenu'); m?.focus(); m?.scrollIntoView(); }}>
      Aller au contenu
    </a>
  );
}
