'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useDialog } from '@/lib/useDialog';
import { Pause, Play, Sound } from './Icons';
import s from './ShowreelPlayer.module.css';

// Barre de contrôles (lecture, progression, temps, son) : masquée, la vidéo s'affiche seule (retour de Nour du 04/12).
const CONTROLS = false;
const pad = (n: number) => String(Math.floor(n)).padStart(2, '0');

/**
 * Lecteur plein écran de la bande démo (hero-video-player.html).
 * Ouverture et fermeture en fondu de 500 ms (0.65, 0, 0.35, 1), défilement bloqué.
 * Fermeture : clic sur le fond, Échap ou fin de la vidéo (plus un bouton « Fermer » pour le clavier et les lecteurs d'écran).
 * Seule la vidéo s'affiche, au-dessus de tout. Desktop : curseur « Fermer ✕ » partout, un clic n'importe où ferme.
 */
export function ShowreelPlayer({ open, onClose, src }: { open: boolean; onClose: () => void; src: string }) {
  const ref = useDialog<HTMLDivElement>(open, onClose);
  const v = useRef<HTMLVideoElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [t, setT] = useState(0);
  const [d, setD] = useState(0);

  useEffect(() => {
    const el = v.current;
    if (open) {
      setLoaded(true); setMuted(false); setT(0);
      return;
    }
    el?.pause();
    // La source est retirée après le fondu de fermeture.
    const id = window.setTimeout(() => setLoaded(false), 500);
    return () => window.clearTimeout(id);
  }, [open]);

  // Lecture dès que la source est en place : avec le son, depuis le début, sans boucle.
  useEffect(() => {
    const e = v.current;
    if (!open || !loaded || !e) return;
    e.muted = false; e.loop = false; e.currentTime = 0;
    e.play().catch(() => {});
  }, [open, loaded]);

  const toggleSound = useCallback(() => {
    const e = v.current; if (!e) return;
    e.muted = !e.muted; setMuted(e.muted);
  }, []);
  const togglePlay = () => { const e = v.current; if (!e) return; if (e.paused) e.play().catch(() => {}); else e.pause(); };
  const seek = (x: number, r: DOMRect) => { const e = v.current; if (e?.duration) e.currentTime = Math.min(1, Math.max(0, (x - r.left) / r.width)) * e.duration; };

  // Rendu directement dans <body> : au-dessus de la barre de navigation et de tout le reste (pas d'empilement limité par <main>).
  const [host, setHost] = useState<HTMLElement | null>(null);
  useEffect(() => setHost(document.body), []);
  if (!host) return null;
  return createPortal(
    <div ref={ref} className={s.player} data-open={open} role="dialog" aria-modal="true" aria-label="Bande démo" aria-hidden={!open} inert={!open}>
      <div className={s.backdrop} onClick={onClose} data-cursor="Fermer" data-cursor-icon="close" />
      <div className={s.stage}>
        <div className={s.frame}>
          <video
            ref={v} className={s.video} src={loaded ? src : undefined} playsInline preload="none"
            onClick={onClose} data-cursor="Fermer" data-cursor-icon="close"
            onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={onClose}
            onTimeUpdate={(e) => setT(e.currentTarget.currentTime)} onLoadedMetadata={(e) => setD(e.currentTarget.duration)}
          />
          {CONTROLS && <div className={s.controls}>
            <button type="button" className={s.btn} onClick={togglePlay} aria-label={playing ? 'Mettre en pause' : 'Lire'}>{playing ? <Pause /> : <Play />}</button>
            <div
              className={s.track} role="slider" tabIndex={0} aria-label="Position dans la vidéo"
              aria-valuemin={0} aria-valuemax={Math.round(d)} aria-valuenow={Math.round(t)} aria-valuetext={`${pad(t / 60)}:${pad(t % 60)}`}
              onClick={(e) => seek(e.clientX, e.currentTarget.getBoundingClientRect())}
              onKeyDown={(e) => {
                const el = v.current; if (!el?.duration) return;
                if (e.key === 'ArrowRight') { e.preventDefault(); el.currentTime = Math.min(el.duration, el.currentTime + 5); }
                if (e.key === 'ArrowLeft') { e.preventDefault(); el.currentTime = Math.max(0, el.currentTime - 5); }
              }}
            >
              <span className={s.bg} /><span className={s.bar} style={{ width: d ? `${(t / d) * 100}%` : 0 }} />
            </div>
            <span className={`${s.time} t-over`} aria-hidden="true">{pad(t / 60)}:{pad(t % 60)}</span>
            <button type="button" className={s.btn} onClick={toggleSound} aria-label={muted ? 'Activer le son' : 'Couper le son'} aria-pressed={muted}><Sound off={muted} /></button>
          </div>}
        </div>
      </div>
      <button type="button" className={`${s.close} t-over`} onClick={onClose}>Fermer</button>
    </div>,
    host,
  );
}
