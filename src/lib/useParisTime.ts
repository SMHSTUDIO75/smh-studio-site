'use client';
import { useEffect, useState } from 'react';

type ParisTime = { time: string; offset: string; h: number; m: number; weekday: string };

function read(now: Date): ParisTime {
  const p: Record<string, string> = {};
  new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', weekday: 'short', timeZoneName: 'shortOffset' })
    .formatToParts(now).forEach((x) => { p[x.type] = x.value; });
  const h = parseInt(p.hour, 10), m = parseInt(p.minute, 10);
  return { time: `${p.hour}:${p.minute}`, offset: (p.timeZoneName ?? 'GMT+1').replace('GMT', 'UTC'), h, m, weekday: p.weekday ?? 'Mon' };
}

/** Heure de Paris « 18:40 », décalage « UTC+1 » (UTC+2 en été, via Intl) et jour, mis à jour en début de chaque seconde. */
export function useParisTime(): ParisTime {
  const [v, setV] = useState<ParisTime>({ time: '--:--', offset: 'UTC+1', h: 12, m: 0, weekday: 'Mon' });
  useEffect(() => {
    let id = 0;
    // Calé sur la seconde (widgets-panel.html) : la minute change pile à l'heure, sans retard.
    const loop = () => {
      const next = read(new Date());
      setV((v) => (v.time === next.time && v.offset === next.offset && v.weekday === next.weekday ? v : next));
      id = window.setTimeout(loop, 1000 - (Date.now() % 1000));
    };
    loop();
    return () => window.clearTimeout(id);
  }, []);
  return v;
}
