import React from 'react';

/**
 * SectionHeader — exact spacing spec:
 *   SMALL LABEL
 *   10px gap
 *   MAIN HEADING
 *   20px gap
 *   DIVIDER LINE
 *   35-40px gap  (mb on the wrapper = 2.5rem ≈ 40px)
 *   CONTENT
 */
export default function SectionHeader({ label, title, number, className = '' }) {
  return (
    <div className={className} style={{ marginBottom: '2.5rem' }}>

      {/* Eyebrow label — "ABOUT ME" */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '10px' }}>
        {number && (
          <span style={{
            fontFamily: 'Share Tech Mono, monospace',
            fontSize: '0.68rem',
            color: 'rgba(255,70,85,0.65)',
            letterSpacing: '0.15em',
          }}>
            /{number}
          </span>
        )}
        <span style={{
          fontFamily: 'Share Tech Mono, monospace',
          fontSize: '0.68rem',
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          color: '#FF4655',
        }}>
          {label}
        </span>
      </div>

      {/* Main heading — "WHO I AM" */}
      <h2 style={{
        fontFamily: 'Rajdhani, sans-serif',
        fontWeight: 700,
        fontSize: 'clamp(2rem, 4.5vw, 3rem)',
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        lineHeight: 1.05,
        color: '#ECE8E1',
        marginBottom: '20px',
      }}>
        {title}
      </h2>

      {/* Divider — then 35-40px gap before content via wrapper margin */}
      <div style={{
        width: '100%',
        height: '1px',
        background: 'linear-gradient(90deg, #FF4655 0%, transparent 55%)',
      }} />
    </div>
  );
}
