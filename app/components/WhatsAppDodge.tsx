'use client';

import { useEffect } from 'react';

/** Tout ce sur quoi le visiteur peut appuyer et que la bulle ne doit jamais recouvrir. */
const TARGETS = '.btn, button, input[type="submit"], [role="button"]';
const GAP = 12;
/** Au-delà de ce décalage, la bulle s'efface plutôt que de monter au milieu de l'écran. */
const MAX_SHIFT = 180;

type Box = { top: number; bottom: number; left: number; right: number };
const overlaps = (a: Box, b: Box) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;

/**
 * Écarte la bulle WhatsApp des boutons de la page : quand un bouton passe dessous, la bulle remonte
 * juste au-dessus de lui ; s'il n'y a pas la place, elle s'efface le temps qu'il passe.
 * Ne rend rien : il pilote la bulle (.wa-fab) par deux réglages lus dans globals.css.
 */
export function WhatsAppDodge() {
  useEffect(() => {
    const fab = document.querySelector<HTMLElement>('.wa-fab');
    if (!fab) return;
    let shift = 0;
    let frame = 0;

    const place = () => {
      frame = 0;
      const rect = fab.getBoundingClientRect();
      if (rect.width === 0) return;
      // Position de repos : la position actuelle, moins le décalage déjà appliqué.
      const home: Box = { top: rect.top + shift, bottom: rect.bottom + shift, left: rect.left, right: rect.right };
      const boxes: Box[] = [];
      document.querySelectorAll<HTMLElement>(TARGETS).forEach((el) => {
        if (fab.contains(el) || el.closest('header, nav')) return;
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0 || r.bottom < 0 || r.top > window.innerHeight) return;
        boxes.push({ top: r.top - GAP, bottom: r.bottom + GAP, left: r.left - GAP, right: r.right + GAP });
      });

      let next = 0;
      let hidden = false;
      // Chaque passage remonte la bulle au-dessus du bouton qu'elle touche encore.
      for (let i = 0; i < 4; i += 1) {
        const at: Box = { ...home, top: home.top - next, bottom: home.bottom - next };
        const hit = boxes.find((b) => overlaps(at, b));
        if (!hit) break;
        next = home.bottom - hit.top;
        if (next > MAX_SHIFT || i === 3) { hidden = true; next = 0; break; }
      }

      shift = next;
      fab.style.setProperty('--wa-shift', `${next}px`);
      if (hidden) fab.setAttribute('data-wa-hidden', '');
      else fab.removeAttribute('data-wa-hidden');
    };

    const schedule = () => { if (!frame) frame = requestAnimationFrame(place); };
    schedule();
    const late = window.setTimeout(schedule, 1500);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.clearTimeout(late);
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);
  return null;
}
