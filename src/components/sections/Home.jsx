import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import HeroCanvas from '../three/HeroCanvas';
import { personal } from '../../data/portfolioData';
import { playHover, playClick } from '../../sound/soundEngine';

export default function Home() {
  const nameRef  = useRef(null);
  const badgeRef = useRef(null);
  const bioRef   = useRef(null);
  const ctaRef   = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.15 });
    tl.fromTo(badgeRef.current,
      { opacity: 0, y: -12 },
      { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
    )
    .fromTo(nameRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
      '-=0.2'
    )
    .fromTo(bioRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
      '-=0.3'
    )
    .fromTo(ctaRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
      '-=0.3'
    );
  }, []);

  return (
    <section
      id="home"
      className="relative flex items-center justify-center overflow-hidden"
      style={{ minHeight: '100vh', background: '#0F1923', scrollMarginTop: '0px' }}
    >
      {/* Three.js radar */}
      <HeroCanvas />

      {/* Dark radial overlay */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(15,25,35,0.5) 0%, rgba(15,25,35,0.92) 70%)',
        }}
        aria-hidden="true"
      />

      {/* Left accent strip */}
      <div
        className="absolute left-0 top-0 bottom-0 z-[2]"
        style={{ width: '3px', background: 'linear-gradient(180deg, transparent 0%, #FF4655 40%, transparent 100%)' }}
        aria-hidden="true"
      />

      {/* Content */}
      <div
        className="relative z-[3] flex flex-col items-start"
        style={{ maxWidth: '820px', width: '100%', padding: '0 2.5rem', paddingTop: '80px' }}
      >
        {/* Badge */}
        <div ref={badgeRef} style={{ opacity: 0, display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.75rem' }}>
          <div style={{ width: '32px', height: '1px', background: '#FF4655' }} />
          <span
            style={{
              fontFamily: 'Share Tech Mono, monospace',
              fontSize: '0.7rem',
              letterSpacing: '0.22em',
              color: '#FF4655',
              textTransform: 'uppercase',
            }}
          >
            Full Stack Developer · MCA Student
          </span>
        </div>

        {/* Name — single line, scales down on mobile */}
        <h1
          ref={nameRef}
          className="hero-name"
          style={{
            opacity: 0,
            fontFamily: 'Rajdhani, sans-serif',
            fontWeight: 700,
            fontSize: 'clamp(2.2rem, 7vw, 5.2rem)',
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            lineHeight: 1.0,
            color: '#ECE8E1',
            marginBottom: '1.75rem',
            whiteSpace: 'nowrap',
          }}
        >
          Aniruddha{' '}
          <span style={{ color: '#FF4655' }}>M V</span>
        </h1>

        {/* Bio */}
        <p
          ref={bioRef}
          style={{
            opacity: 0,
            maxWidth: '520px',
            fontSize: '0.97rem',
            lineHeight: '1.78',
            color: 'rgba(236,232,225,0.65)',
            marginBottom: '2.5rem',
          }}
        >
          {personal.bio}
        </p>

        {/* CTAs — always side by side, share width equally */}
        <div
          ref={ctaRef}
          style={{
            opacity: 0,
            display: 'flex',
            flexWrap: 'nowrap',
            gap: '0.875rem',
            alignItems: 'stretch',
            maxWidth: '520px',
          }}
        >
          <a
            href="#projects"
            className="btn-primary"
            onMouseEnter={playHover}
            onClick={e => {
              playClick();
              e.preventDefault();
              const el = document.getElementById('projects');
              if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 64, behavior: 'smooth' });
            }}
            style={{ flex: 1, justifyContent: 'center' }}
          >
            View Projects
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a
            href={personal.resumeUrl}
            className="btn-outline"
            target="_blank"
            rel="noopener noreferrer"
            download="Aniruddha_MV_Resume.pdf"
            onMouseEnter={playHover}
            onClick={playClick}
            style={{ flex: 1, justifyContent: 'center' }}
          >
            Download Resume
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M7 1v9M3 7l4 4 4-4M1 13h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>

        {/* Status strip — stacks on mobile via hero-status class */}
        <div
          className="hero-status"
          style={{
            marginTop: '3.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '1.25rem',
            fontFamily: 'Share Tech Mono, monospace',
            fontSize: '0.65rem',
            color: 'rgba(236,232,225,0.3)',
            letterSpacing: '0.12em',
          }}
        >
          <span>MYSURU, INDIA</span>
          <span className="sep" style={{ width: '1px', height: '12px', background: 'rgba(236,232,225,0.2)', display: 'inline-block' }} />
          <span>OPEN TO OPPORTUNITIES</span>
          <span className="sep" style={{ width: '1px', height: '12px', background: 'rgba(236,232,225,0.2)', display: 'inline-block' }} />
          <span style={{ color: '#FF4655' }}>● AVAILABLE</span>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 z-[3]" style={{ transform: 'translateX(-50%)' }} aria-hidden="true">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}
        >
          <div style={{ width: '1px', height: '32px', background: 'linear-gradient(180deg, transparent, #FF4655)' }} />
          <div style={{ width: '4px', height: '4px', background: '#FF4655', transform: 'rotate(45deg)' }} />
        </motion.div>
      </div>
    </section>
  );
}
