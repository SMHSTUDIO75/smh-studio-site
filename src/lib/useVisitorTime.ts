'use client';
import { useEffect, useState } from 'react';

/** Décalage du visiteur au format de widgets-panel.html : « UTC+1 », « UTC-5 », « UTC+5:30 ». */
function offsetLabel(now: Date) {
  const off = -now.getTimezoneOffset();
  const sign = off >= 0 ? '+' : '-';
  const a = Math.abs(off), h = Math.floor(a / 60), m = a % 60;
  return `UTC${sign}${h}${m ? ':' + String(m).padStart(2, '0') : ''}`;
}

/** Heure locale du visiteur (« 18:40 ») et son décalage, mis à jour en début de chaque seconde. */
export function useVisitorTime() {
  const [v, setV] = useState({ time: '--:--', offset: 'UTC' });
  useEffect(() => {
    let id = 0;
    const loop = () => {
      const now = new Date();
      const next = { time: now.toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit' }), offset: offsetLabel(now) };
      setV((p) => (p.time === next.time && p.offset === next.offset ? p : next));
      id = window.setTimeout(loop, 1000 - (Date.now() % 1000));
    };
    loop();
    return () => window.clearTimeout(id);
  }, []);
  return v;
}
