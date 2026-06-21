import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from '../ui/SectionWrapper';
import SectionHeader from '../ui/SectionHeader';
import { education } from '../../data/portfolioData';

export default function Education() {
  return (
    <SectionWrapper id="education" style={{ background: '#131f2b' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', width: '100%' }}>
        <SectionHeader label="Academic History" title="Education" />

        {/* ─── Desktop Timeline ──────────────────────────────────────────────
            Layout: vertical red rail on the left, cards fill the right.
            Each card has ample internal padding and clear typographic hierarchy.
        ─────────────────────────────────────────────────────────────────── */}
        <div style={{ position: 'relative', paddingLeft: '56px' }}>

          {/* Vertical rail */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '11px',
              top: '8px',
              bottom: '8px',
              width: '2px',
              background: 'linear-gradient(180deg, #FF4655 0%, rgba(255,70,85,0.12) 100%)',
            }}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            {education.map((edu, index) => (
              <motion.div
                key={edu.level}
                initial={{ opacity: 0, x: -28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: index * 0.13, ease: [0.22, 1, 0.36, 1] }}
                style={{ position: 'relative' }}
              >
                {/* Timeline dot */}
                <div
                  aria-hidden="true"
                  className={edu.current ? 'timeline-dot current' : 'timeline-dot'}
                  style={{
                    position: 'absolute',
                    left: '-49px',
                    top: '28px',
                  }}
                />

                {/* Card */}
                <div
                  className="val-card tactical-border"
                  style={{ padding: '2.25rem 2.5rem' }}
                >
                  {/* ── Top row: level badge + period ─── */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      justifyContent: 'space-between',
                      gap: '1.5rem',
                      flexWrap: 'wrap',
                      marginBottom: '1rem',
                    }}
                  >
                    {/* Left: badge row */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                      <span
                        style={{
                          fontFamily: 'Share Tech Mono, monospace',
                          fontSize: '0.68rem',
                          letterSpacing: '0.18em',
                          color: '#FF4655',
                          textTransform: 'uppercase',
                        }}
                      >
                        {edu.level}
                      </span>
                      {edu.current && (
                        <span
                          style={{
                            background: 'rgba(255,70,85,0.12)',
                            border: '1px solid rgba(255,70,85,0.35)',
                            color: '#FF4655',
                            fontFamily: 'Share Tech Mono, monospace',
                            fontSize: '0.58rem',
                            letterSpacing: '0.12em',
                            padding: '0.15rem 0.6rem',
                            textTransform: 'uppercase',
                          }}
                        >
                          Currently Pursuing
                        </span>
                      )}
                    </div>

                    {/* Right: period */}
                    <span
                      style={{
                        fontFamily: 'Share Tech Mono, monospace',
                        fontSize: '0.72rem',
                        color: 'rgba(236,232,225,0.38)',
                        letterSpacing: '0.08em',
                        flexShrink: 0,
                      }}
                    >
                      {edu.period}
                    </span>
                  </div>

                  {/* ── Degree title ─── */}
                  <h3
                    style={{
                      fontFamily: 'Rajdhani, sans-serif',
                      fontWeight: 700,
                      fontSize: '1.35rem',
                      letterSpacing: '0.05em',
                      textTransform: 'uppercase',
                      color: '#ECE8E1',
                      marginBottom: '0.6rem',
                    }}
                  >
                    {edu.degree}
                  </h3>

                  {/* ── Institution + Location ─── */}
                  <p
                    style={{
                      color: 'rgba(236,232,225,0.7)',
                      fontSize: '0.95rem',
                      marginBottom: '0.35rem',
                    }}
                  >
                    {edu.institution}
                  </p>
                  <p
                    style={{
                      color: 'rgba(236,232,225,0.38)',
                      fontSize: '0.82rem',
                      marginBottom: '1.25rem',
                      fontFamily: 'Share Tech Mono, monospace',
                      letterSpacing: '0.04em',
                    }}
                  >
                    {edu.location}
                  </p>

                  {/* ── Score ─── */}
                  {edu.score && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ width: '28px', height: '2px', background: '#FF4655' }} />
                      <span
                        style={{
                          fontFamily: 'Rajdhani, sans-serif',
                          fontWeight: 700,
                          fontSize: '1.1rem',
                          color: '#FF4655',
                          letterSpacing: '0.04em',
                        }}
                      >
                        {edu.score}
                      </span>
                      {edu.scoreLabel && (
                        <span
                          style={{
                            color: 'rgba(236,232,225,0.4)',
                            fontSize: '0.85rem',
                          }}
                        >
                          / {edu.scoreLabel}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
