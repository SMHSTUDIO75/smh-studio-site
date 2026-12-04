'use client';
import { site } from '@/content/site';
import { useDialog } from '@/lib/useDialog';
import { useParisTime } from '@/lib/useParisTime';
import { CopyEmail } from './CopyEmail';
import s from './WidgetsPanel.module.css';

/** Panneau des widgets (Koto N4). Version socle : heure de Paris et email.
 *  Carte de visite, disponibilité, histoires et sceau arrivent à l'étape 2 (planches Widgets*). */
export function WidgetsPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useDialog<HTMLDivElement>(open, onClose);
  const { time, offset } = useParisTime();
  return (
    <div data-open={open} aria-hidden={!open} inert={!open}>
      <div className={s.veil} onClick={onClose} />
      <div ref={ref} className={s.panel} role="dialog" aria-modal="true" aria-label="Widgets">
        <div className={s.head}>
          <span className="t-over c-2">Widgets</span>
          <button type="button" className={`${s.close} t-over`} onClick={onClose}>Fermer</button>
        </div>
        <div className={s.card}>
          <p className="t-over c-2">{site.city}</p>
          <p className={`t-stats ${s.clock}`} style={{ fontSize: 'var(--t-stats-mobile-size)', fontWeight: 300, lineHeight: 1, marginTop: '0.75rem' }}>{time}</p>
          <p className="t-over c-2" style={{ marginTop: '0.5rem' }}>{offset}</p>
        </div>
        <div className={`${s.card} ${s.row}`}>
          <div>
            <p className="t-over c-meta">Dites bonjour</p>
            <a href={`mailto:${site.email}`} className="t-over" style={{ display: 'block', marginTop: '0.25rem' }}>{site.email}</a>
          </div>
          <CopyEmail className={s.copy} />
        </div>
      </div>
    </div>
  );
}
