import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  isSoundEnabled,
  setSoundEnabled,
  playHover,
  playClick,
  playNav,
  playToggle,
} from '../sound/soundEngine';

const NAV_LINKS = [
  { label: 'Home',         href: '#home' },
  { label: 'About',        href: '#about' },
  { label: 'Skills',       href: '#skills' },
  { label: 'Projects',     href: '#projects' },
  { label: 'Education',    href: '#education' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact',      href: '#contact' },
];

const NAVBAR_HEIGHT = 64;

// ─── Sound Toggle Icon ─────────────────────────────────────────────────────────
function SoundIcon({ on }) {
  return on ? (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
      <path d="M15.54 8.46a5 5 0 010 7.07"/>
      <path d="M19.07 4.93a10 10 0 010 14.14"/>
    </svg>
  ) : (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
      <line x1="23" y1="9" x2="17" y2="15"/>
      <line x1="17" y1="9" x2="23" y2="15"/>
    </svg>
  );
}

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false);
  const [active,     setActive]     = useState('home');
  const [menuOpen,   setMenuOpen]   = useState(false);
  const [soundOn,    setSoundOn]    = useState(() => isSoundEnabled());

  // Track if we're programmatically scrolling (suppresses IO false-triggers)
  const isScrollingRef = useRef(false);
  const scrollTimerRef = useRef(null);

  // ── Glass navbar on scroll ─────────────────────────────────────────────────
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // ── Active section tracker ─────────────────────────────────────────────────
  useEffect(() => {
    const ids = NAV_LINKS.map(l => l.href.replace('#', ''));
    const observers = [];

    ids.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          // Skip updates while we're programmatically scrolling
          if (isScrollingRef.current) return;
          if (entry.isIntersecting) setActive(id);
        },
        { rootMargin: `-${NAVBAR_HEIGHT + 1}px 0px -50% 0px`, threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach(o => o.disconnect());
  }, []);

  // ── Smooth scroll to section ───────────────────────────────────────────────
  const scrollToSection = useCallback((id) => {
    const el = document.getElementById(id);
    if (!el) return;

    // Mark as programmatic scroll
    isScrollingRef.current = true;
    if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);

    // Update active immediately on click
    setActive(id);

    const elTop = el.getBoundingClientRect().top + window.scrollY;
    const offset = id === 'home' ? 0 : NAVBAR_HEIGHT;

    window.scrollTo({ top: elTop - offset, behavior: 'smooth' });

    // Re-enable IO tracking after scroll settles (~800ms)
    scrollTimerRef.current = setTimeout(() => {
      isScrollingRef.current = false;
    }, 900);
  }, []);

  const handleNavClick = useCallback((e, href) => {
    e.preventDefault();
    const id = href.replace('#', '');
    playNav();

    // Suppress IO active-tracking during the panel transition (~800ms total)
    isScrollingRef.current = true;
    if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
    scrollTimerRef.current = setTimeout(() => {
      isScrollingRef.current = false;
    }, 800);

    // Update active highlight immediately
    setActive(id);
    setMenuOpen(false);

    // Fire the panel-wipe transition (PageTransition handles the actual scroll)
    window.dispatchEvent(new CustomEvent('page-transition', { detail: { targetId: id } }));
  }, []);

  // ── Sound toggle ───────────────────────────────────────────────────────────
  const handleSoundToggle = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
    // Always play toggle feedback directly (bypass isSoundEnabled check)
    playToggle(next);
  };

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50"
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={{
          height: `${NAVBAR_HEIGHT}px`,
          background: scrolled ? 'rgba(13,21,32,0.96)' : 'rgba(15,25,35,0.7)',
          backdropFilter: 'blur(14px)',
          borderBottom: scrolled
            ? '1px solid rgba(236,232,225,0.07)'
            : '1px solid transparent',
          transition: 'background 0.35s ease, border-color 0.35s ease',
        }}
      >
        <div
          className="mx-auto flex items-center justify-between h-full"
          style={{ maxWidth: '1280px', padding: '0 2rem' }}
        >
          {/* Logo */}
          <a
            href="#home"
            onClick={e => handleNavClick(e, '#home')}
            onMouseEnter={playHover}
            className="flex items-center gap-2 no-underline"
            aria-label="Aniruddha M V — Home"
          >
            <span
              style={{
                fontFamily: 'Rajdhani, sans-serif',
                fontWeight: 700,
                fontSize: '1.35rem',
                letterSpacing: '0.12em',
                color: '#ECE8E1',
              }}
            >
              <span style={{ color: '#FF4655' }}>A</span>MV
            </span>
            <div style={{ width: '6px', height: '6px', background: '#FF4655', transform: 'rotate(45deg)', flexShrink: 0 }} />
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
            {NAV_LINKS.map(link => {
              const id = link.href.replace('#', '');
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={e => handleNavClick(e, link.href)}
                  onMouseEnter={playHover}
                  className={`nav-link ${active === id ? 'active' : ''}`}
                  aria-current={active === id ? 'page' : undefined}
                >
                  {link.label}
                </a>
              );
            })}

            {/* Sound toggle */}
            <button
              onClick={handleSoundToggle}
              aria-label={soundOn ? 'Mute sound effects' : 'Enable sound effects'}
              title={soundOn ? 'Sound On' : 'Sound Off'}
              style={{
                background: 'none',
                border: '1px solid rgba(236,232,225,0.12)',
                color: soundOn ? '#FF4655' : 'rgba(236,232,225,0.35)',
                padding: '0.35rem 0.5rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'color 0.2s, border-color 0.2s',
                marginLeft: '0.25rem',
              }}
            >
              <SoundIcon on={soundOn} />
            </button>
          </nav>

          {/* Mobile right side: sound toggle + hamburger */}
          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={handleSoundToggle}
              aria-label={soundOn ? 'Mute' : 'Unmute'}
              style={{
                background: 'none',
                border: 'none',
                color: soundOn ? '#FF4655' : 'rgba(236,232,225,0.35)',
                cursor: 'pointer',
                padding: '4px',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <SoundIcon on={soundOn} />
            </button>

            <button
              className="flex flex-col gap-1.5 p-2"
              onClick={() => { setMenuOpen(v => !v); playClick(); }}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              <motion.span animate={menuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                style={{ display: 'block', width: '22px', height: '2px', background: '#ECE8E1' }}
                transition={{ duration: 0.2 }} />
              <motion.span animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
                style={{ display: 'block', width: '22px', height: '2px', background: '#ECE8E1' }}
                transition={{ duration: 0.2 }} />
              <motion.span animate={menuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                style={{ display: 'block', width: '22px', height: '2px', background: '#ECE8E1' }}
                transition={{ duration: 0.2 }} />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 md:hidden"
            style={{
              background: 'rgba(13,21,32,0.98)',
              backdropFilter: 'blur(18px)',
              paddingTop: `${NAVBAR_HEIGHT}px`,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Accent bar under navbar */}
            <div style={{
              height: '2px',
              background: 'linear-gradient(90deg, #FF4655, transparent)',
              marginBottom: '2rem',
              flexShrink: 0,
            }} />

            <nav
              style={{ padding: '0 28px', display: 'flex', flexDirection: 'column', gap: '0' }}
              aria-label="Mobile navigation"
            >
              {NAV_LINKS.map((link, i) => {
                const id = link.href.replace('#', '');
                return (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={e => handleNavClick(e, link.href)}
                    onMouseEnter={playHover}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.3 }}
                    className={`mobile-nav-item ${active === id ? 'active' : ''}`}
                  >
                    {link.label}
                  </motion.a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
