'use client';
import { useEffect, useState } from 'react';

/** Heure de Paris « 18:40 » et décalage « UTC+1 » (UTC+2 en été), mis à jour chaque minute. */
export function useParisTime() {
  const [v, setV] = useState({ time: '--:--', offset: 'UTC+1' });
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const time = new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', hour: '2-digit', minute: '2-digit' }).format(now);
      const tz = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', timeZoneName: 'shortOffset' }).formatToParts(now).find((p) => p.type === 'timeZoneName')?.value ?? 'GMT+1';
      setV({ time, offset: tz.replace('GMT', 'UTC') });
    };
    tick();
    const id = window.setInterval(tick, 15000);
    return () => window.clearInterval(id);
  }, []);
  return v;
}
