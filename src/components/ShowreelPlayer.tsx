'use client';
import { useEffect, useRef } from 'react';
import { useDialog } from '@/lib/useDialog';

/** Lecteur plein écran de la bande démo (lecteur maison, pas de Vimeo). Version socle : contrôles natifs. */
export function ShowreelPlayer({ open, onClose, src }: { open: boolean; onClose: () => void; src: string }) {
  const ref = useDialog<HTMLDivElement>(open, onClose);
  const v = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (open) v.current?.play().catch(() => {});
    else v.current?.pause();
  }, [open]);
  if (!open) return null;
  return (
    <div ref={ref} role="dialog" aria-modal="true" aria-label="Bande démo" style={{ position: 'fixed', inset: 0, zIndex: 'var(--z-panel)' as unknown as number, background: 'var(--c-black)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <video ref={v} src={src} controls playsInline style={{ width: '100%', maxHeight: '100%' }} />
      <button type="button" onClick={onClose} className="t-over" style={{ position: 'absolute', top: '1rem', right: '1rem', height: '2.75rem', padding: '0 1rem', borderRadius: 'var(--radius-xs)', background: 'var(--c-button-bg)', backdropFilter: 'blur(40px)' }}>Fermer</button>
    </div>
  );
}
