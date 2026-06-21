import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from '../ui/SectionWrapper';
import SectionHeader from '../ui/SectionHeader';
import { featuredProjects, additionalProjects } from '../../data/portfolioData';
import { playHover, playClick } from '../../sound/soundEngine';

function IconExternal() {
  return (
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
      <path d="M2 11L11 2M11 2H5.5M11 2V7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

// ── Featured Card ─────────────────────────────────────────────────────────────
function FeaturedCard({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="val-card tactical-border overflow-hidden"
      style={{ display: 'flex', flexDirection: 'column' }}
      onMouseEnter={playHover}
    >
      {/* ── IMAGE ──────────────────────────────────────────────────────────────
          Replace: drop PNG/JPG into public/images/projects/
          Update the `image` field in src/data/portfolioData.js
      ─────────────────────────────────────────────────────────────────────── */}
      <div className="project-img-wrap">
        {project.image ? (
          <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" />
        ) : (
          <div style={{
            width: '100%', height: '100%', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            background: 'linear-gradient(135deg, #131f2b 0%, #0d1520 100%)',
            color: 'rgba(255,70,85,0.3)', fontFamily: 'Share Tech Mono, monospace',
            fontSize: '0.7rem', letterSpacing: '0.15em',
          }}>
            [ IMAGE PENDING ]
          </div>
        )}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: '50%',
          background: 'linear-gradient(0deg, rgba(15,25,35,0.9) 0%, transparent 100%)',
          pointerEvents: 'none',
        }} aria-hidden="true" />
      </div>

      {/* Body */}
      <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
        <div>
          <h3 style={{
            fontFamily: 'Rajdhani, sans-serif', fontWeight: 700,
            fontSize: '1.35rem', letterSpacing: '0.06em',
            textTransform: 'uppercase', color: '#ECE8E1', marginBottom: '0.35rem',
          }}>
            {project.title}
          </h3>
          <p style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: '0.68rem', letterSpacing: '0.1em', color: '#FF4655' }}>
            {project.tagline}
          </p>
        </div>

        <p style={{ color: 'rgba(236,232,225,0.65)', fontSize: '0.9rem', lineHeight: '1.75', flex: 1 }}>
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2" style={{ marginTop: '0.25rem' }}>
          {project.tech.map(t => <span key={t} className="skill-chip">{t}</span>)}
        </div>

        <div className="flex gap-3 flex-wrap" style={{ marginTop: '0.5rem' }}>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
              className="btn-primary" onMouseEnter={playHover} onClick={playClick}
              style={{ fontSize: '0.78rem', padding: '0.6rem 1.25rem' }}>
              Live Demo <IconExternal />
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
              className="btn-outline" onMouseEnter={playHover} onClick={playClick}
              style={{ fontSize: '0.78rem', padding: '0.6rem 1.25rem' }}>
              GitHub <IconExternal />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

// ── Additional Card ───────────────────────────────────────────────────────────
function AdditionalCard({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="val-card tactical-border overflow-hidden"
      style={{ display: 'flex', flexDirection: 'column' }}
      onMouseEnter={playHover}
    >
      <div className="project-img-wrap" style={{ aspectRatio: '16/8' }}>
        {project.image ? (
          <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" />
        ) : (
          <div style={{
            width: '100%', height: '100%', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            background: 'linear-gradient(135deg, #131f2b 0%, #0d1520 100%)',
            color: 'rgba(255,70,85,0.3)', fontFamily: 'Share Tech Mono, monospace',
            fontSize: '0.65rem', letterSpacing: '0.12em',
          }}>
            [ IMAGE PENDING ]
          </div>
        )}
      </div>

      <div style={{ padding: '1.75rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
        <div>
          <h3 style={{
            fontFamily: 'Rajdhani, sans-serif', fontWeight: 700,
            fontSize: '1.15rem', letterSpacing: '0.06em',
            textTransform: 'uppercase', color: '#ECE8E1', marginBottom: '0.25rem',
          }}>
            {project.title}
          </h3>
          <p style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: '0.65rem', letterSpacing: '0.08em', color: '#FF4655' }}>
            {project.tagline}
          </p>
        </div>

        <p style={{ color: 'rgba(236,232,225,0.6)', fontSize: '0.88rem', lineHeight: '1.7', flex: 1 }}>
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.tech.map(t => <span key={t} className="skill-chip" style={{ fontSize: '0.68rem' }}>{t}</span>)}
        </div>

        <div className="flex gap-3 mt-1">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
              className="btn-primary" onMouseEnter={playHover} onClick={playClick}
              style={{ fontSize: '0.74rem', padding: '0.5rem 1.1rem' }}>
              Live Demo <IconExternal />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}


// ── Projects Section ──────────────────────────────────────────────────────────
export default function Projects() {
  return (
    <SectionWrapper id="projects" style={{ background: '#0F1923' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <SectionHeader label="Selected Work" title="Projects" />

        {/* Featured projects — directly after section header */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {featuredProjects.map((p, i) => (
            <FeaturedCard key={p.id} project={p} index={i} />
          ))}
        </div>

        {/* Subtle divider between groups */}
        <div style={{
          marginTop: '5rem',
          marginBottom: '3.5rem',
          height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(236,232,225,0.08) 30%, rgba(236,232,225,0.08) 70%, transparent)',
        }} aria-hidden="true" />

        {/* Additional projects */}
        <div className="grid sm:grid-cols-2 gap-7" style={{ maxWidth: '860px' }}>
          {additionalProjects.map((p, i) => (
            <AdditionalCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
