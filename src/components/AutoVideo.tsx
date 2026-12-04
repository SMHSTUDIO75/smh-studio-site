'use client';
import { forwardRef, useEffect, useImperativeHandle, useRef, type VideoHTMLAttributes } from 'react';

/** Vidéo d'ambiance muette en boucle. Pas de lecture automatique si l'utilisateur réduit les animations. */
export const AutoVideo = forwardRef<HTMLVideoElement, VideoHTMLAttributes<HTMLVideoElement> & { paused?: boolean }>(function AutoVideo({ paused, ...rest }, ref) {
  const v = useRef<HTMLVideoElement>(null);
  useImperativeHandle(ref, () => v.current!);
  useEffect(() => {
    const el = v.current;
    if (!el) return;
    el.muted = true;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || reduced) el.pause();
    else el.play().catch(() => {});
  }, [paused]);
  return <video ref={v} muted loop playsInline preload="metadata" aria-hidden="true" {...rest} />;
});
