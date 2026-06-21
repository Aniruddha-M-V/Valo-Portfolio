import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';

export default function LoadingScreen() {
  const barRef = useRef(null);

  useEffect(() => {
    gsap.to(barRef.current, {
      width: '100%',
      duration: 1.8,
      ease: 'power2.inOut',
    });
  }, []);

  return (
    <motion.div
      key="loading"
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center"
      style={{ background: '#0F1923' }}
      exit={{ opacity: 0, transition: { duration: 0.5, ease: 'easeInOut' } }}
    >
      {/* Logo mark */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
      >
        {/* AMV */}
        <div
          style={{
            fontFamily: 'Rajdhani, sans-serif',
            fontWeight: 700,
            fontSize: '3rem',
            letterSpacing: '0.25em',
            color: '#FF4655',
            lineHeight: 1,
            marginBottom: '14px',   /* gap between AMV and line */
          }}
        >
          AMV
        </div>

        {/* Red accent line */}
        <div
          style={{
            width: '40px',
            height: '2px',
            background: '#FF4655',
            marginBottom: '24px',  /* gap between line and progress bar */
          }}
        />

        {/* Progress bar */}
        <div
          className="loading-bar-track"
          style={{ marginBottom: '14px' }}  /* gap between bar and text */
        >
          <div ref={barRef} className="loading-bar-fill" style={{ width: '0%' }} />
        </div>

        {/* Status text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          style={{
            fontFamily: 'Share Tech Mono, monospace',
            fontSize: '0.68rem',
            letterSpacing: '0.2em',
            color: 'rgba(236,232,225,0.4)',
          }}
        >
          INITIALIZING SYSTEM
          <span
            style={{
              display: 'inline-block',
              width: '6px',
              height: '1em',
              background: '#FF4655',
              marginLeft: '4px',
              verticalAlign: 'middle',
              animation: 'blink 1s step-end infinite',
            }}
          />
        </motion.p>
      </motion.div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0; }
        }
      `}</style>
    </motion.div>
  );
}
