// Icônes de la maquette : grille 10×10, trait de 1 px.
type P = { size?: number; className?: string };
const svg = (size = 10) => ({ viewBox: '0 0 10 10', width: size, height: size, 'aria-hidden': true, focusable: false, style: { display: 'block' } as const });

export const ArrowUpRight = ({ size, className }: P) => (
  <svg {...svg(size)} className={className}><path d="M1.6 8.4 L8.4 1.6 M3.2 1.6 H8.4 V6.8" stroke="currentColor" strokeWidth="1" strokeLinecap="square" fill="none" /></svg>
);
export const Dots = ({ size, className }: P) => (
  <svg {...svg(size)} className={className}>
    <circle className="c1" cx="3" cy="3" r="1" fill="currentColor" /><circle className="c2" cx="7" cy="3" r="1" fill="currentColor" />
    <circle className="c3" cx="3" cy="7" r="1" fill="currentColor" /><circle className="c4" cx="7" cy="7" r="1" fill="currentColor" />
  </svg>
);
export const Copy = ({ size, className }: P) => (
  <svg {...svg(size)} className={className}><rect x="3.5" y="3.5" width="5" height="5" stroke="currentColor" strokeWidth="1" fill="none" /><path d="M1.5 6.5 V1.5 H6.5" stroke="currentColor" strokeWidth="1" fill="none" /></svg>
);
export const Play = ({ size, className }: P) => (
  <svg {...svg(size)} className={className}><path d="M2.9 1.6 L9.4 5 L2.9 8.4 Z" fill="currentColor" /></svg>
);
export const Check = ({ size, className }: P) => (
  <svg {...svg(size)} className={className}><path d="M1.6 5.2 L4 7.6 L8.4 2.6" stroke="currentColor" strokeWidth="1" fill="none" /></svg>
);
export const ArrowLeft = ({ size, className }: P) => (
  <svg {...svg(size)} className={className}><path d="M8.6 5 H1.6 M4.6 2 L1.6 5 L4.6 8" stroke="currentColor" strokeWidth="1" strokeLinecap="square" fill="none" /></svg>
);
export const Close = ({ size, className }: P) => (
  <svg {...svg(size)} className={className}><path d="M2 2 L8 8 M8 2 L2 8" stroke="currentColor" strokeWidth="1" strokeLinecap="square" fill="none" /></svg>
);
/** Contrôle vidéo 24×24 (pause / lecture). */
export const VideoToggle = ({ paused }: { paused: boolean }) => (
  <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" style={{ display: 'block' }}>
    <circle cx="12" cy="12" r="11.5" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.2" />
    {paused ? (
      <path d="M10 8.4 L15.6 12 L10 15.6 Z" fill="currentColor" opacity="0.5" />
    ) : (
      <path d="M10.2 8.6 V15.4 M13.8 8.6 V15.4" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.5" />
    )}
  </svg>
);
export const Plus = ({ size, className }: P) => (
  <svg {...svg(size)} className={className}><path d="M5 8.41V1.58 M1.58 5H8.41" stroke="currentColor" strokeWidth="1" strokeLinecap="square" fill="none" /></svg>
);
/** Widgets ouverts : les quatre points aux coins. */
export const DotsOpen = ({ size, className }: P) => (
  <svg {...svg(size)} className={className}>
    {/* Panneau ouvert : quatre petits carrés pleins (widgets-panel.html). */}
    <rect x="1.5" y="1.5" width="3" height="3" fill="currentColor" /><rect x="5.5" y="1.5" width="3" height="3" fill="currentColor" />
    <rect x="1.5" y="5.5" width="3" height="3" fill="currentColor" /><rect x="5.5" y="5.5" width="3" height="3" fill="currentColor" />
  </svg>
);
/** Retourner la carte. */
export const Turn = ({ size, className }: P) => (
  <svg {...svg(size)} className={className}><path d="M8.4 5.6A3.5 3.5 0 1 1 7.6 2.6" stroke="currentColor" fill="none" /><path d="M8.3 1.2V3.4H6.1" stroke="currentColor" strokeLinecap="square" fill="none" /></svg>
);
export const Pause = ({ size, className }: P) => (
  <svg {...svg(size)} className={className}><path d="M3 1.6 V8.4 M7 1.6 V8.4" stroke="currentColor" strokeWidth="1.2" fill="none" /></svg>
);
/** Haut-parleur ; off = barré. */
export const Sound = ({ size, className, off }: P & { off?: boolean }) => (
  <svg {...svg(size)} className={className}>
    <path d="M1.2 3.6 H3 L5.6 1.4 V8.6 L3 6.4 H1.2 Z" fill="currentColor" />
    {off ? <path d="M7 3.4 L9.4 6.6 M9.4 3.4 L7 6.6" stroke="currentColor" strokeWidth="1" fill="none" /> : <path d="M7.2 3.2 Q8.4 5 7.2 6.8 M8.4 2 Q10.4 5 8.4 8" stroke="currentColor" strokeWidth="0.9" fill="none" />}
  </svg>
);
