import React, { useEffect, useRef, useState } from 'react';

/**
 * PageTransition — Valorant-style panel wipe.
 *
 * State machine:
 *   'idle'  → panel parked off-screen LEFT  (no pointer events)
 *   'in'    → panel sweeps to centre  (covers viewport, blocks input)
 *   'out'   → panel sweeps off RIGHT  (reveals new section)
 *
 * Triggered by a custom DOM event:
 *   window.dispatchEvent(new CustomEvent('page-transition', { detail: { targetId } }))
 *
 * While the panel covers the screen the target section is instant-scrolled into
 * position, so the reveal always shows the correct content.
 */
export default function PageTransition() {
  const [phase, setPhase] = useState('idle');
  const phaseRef = useRef('idle');

  function go(p) {
    phaseRef.current = p;
    setPhase(p);
  }

  useEffect(() => {
    const onTransition = (e) => {
      const { targetId } = e.detail;

      // --- Phase 1: sweep IN (280ms) ---
      go('in');

      setTimeout(() => {
        // --- Instant scroll while hidden ---
        const el = document.getElementById(targetId);
        if (el) {
          const offset = targetId === 'home' ? 0 : 64;
          const top = el.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'instant' });
        }

        // --- Tiny hold so the browser has painted the new scroll position ---
        setTimeout(() => {
          // --- Phase 2: sweep OUT (360ms) ---
          go('out');

          setTimeout(() => {
            // --- Reset instantly to off-left (no transition) ---
            go('idle');
          }, 400);
        }, 40);
      }, 310);
    };

    window.addEventListener('page-transition', onTransition);
    return () => window.removeEventListener('page-transition', onTransition);
  }, []);

  /* Transform values for each phase */
  const transform =
    phase === 'idle' ? 'translateX(-105%)' :
    phase === 'in'   ? 'translateX(0%)'   :
    /* out */          'translateX(105%)';

  /* Only animate in→out; idle reset must be instant */
  const transition =
    phase === 'in'  ? 'transform 0.31s cubic-bezier(0.76, 0, 0.24, 1)' :
    phase === 'out' ? 'transform 0.38s cubic-bezier(0.76, 0, 0.24, 1)' :
    'none';

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9990,
        pointerEvents: phase === 'idle' ? 'none' : 'all',
        transform,
        transition,
        willChange: 'transform',
        background: '#0d1520',
        overflow: 'hidden',
      }}
    >
      {/* Red accent line — rides the RIGHT (leading) edge as it sweeps in */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '3px',
          height: '100%',
          background:
            'linear-gradient(180deg, transparent 0%, #FF4655 25%, #FF4655 75%, transparent 100%)',
        }}
      />

      {/* Subtle tactical grid on the panel */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255,70,85,0.025) 1px, transparent 1px),' +
            'linear-gradient(90deg, rgba(255,70,85,0.025) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
    </div>
  );
}
