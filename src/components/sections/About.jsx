import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from '../ui/SectionWrapper';
import SectionHeader from '../ui/SectionHeader';
import { personal } from '../../data/portfolioData';
import { playHover, playClick } from '../../sound/soundEngine';

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.13 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

const infoItems = [
  { label: 'Location',  value: 'Mysuru, Karnataka, India' },
  { label: 'Degree',    value: 'MCA — Vidyavardhaka College of Engineering' },
  { label: 'Focus',     value: 'Full Stack Web Development' },
  { label: 'Available', value: 'Open to Internship & Entry-Level Opportunities' },
];

export default function About() {
  return (
    <SectionWrapper id="about" style={{ background: '#0F1923' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <SectionHeader label="About Me" title="Who I Am" />

        <div className="grid md:grid-cols-2 gap-20 items-start">
          {/* Left — bio text */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
            className="flex flex-col gap-8"
          >
            <motion.p variants={fadeUp}
              style={{ color: 'rgba(236,232,225,0.75)', lineHeight: '1.85', fontSize: '0.98rem' }}>
              I'm <strong style={{ color: '#ECE8E1' }}>Aniruddha M V</strong>, an MCA student at
              Vidyavardhaka College of Engineering, Mysuru, with a strong foundation in full-stack
              web development. I build practical, responsive, and user-centric web applications
              with a focus on clean architecture and efficient code.
            </motion.p>

            <motion.p variants={fadeUp}
              style={{ color: 'rgba(236,232,225,0.75)', lineHeight: '1.85', fontSize: '0.98rem' }}>
              My academic journey started with a BCA from SDM College, Ujire, where I built my
              core in computer science, databases, and programming — graduating with a CGPA of{' '}
              <strong style={{ color: '#FF4655' }}>8.31</strong>.
            </motion.p>

            <motion.p variants={fadeUp}
              style={{ color: 'rgba(236,232,225,0.75)', lineHeight: '1.85', fontSize: '0.98rem' }}>
              I'm passionate about solving real-world problems and thrive at the intersection of{' '}
              <strong style={{ color: '#ECE8E1' }}>elegant UI</strong> and{' '}
              <strong style={{ color: '#ECE8E1' }}>robust backend logic</strong>.
              Currently deepening my expertise in React, Node.js, and cloud deployment while
              actively seeking opportunities to grow and contribute.
            </motion.p>

            <motion.div variants={fadeUp} className="flex gap-5 mt-2 flex-wrap">
              <a
                href={`mailto:${personal.email}`}
                className="btn-primary"
                onMouseEnter={playHover}
                onClick={playClick}
                style={{ fontSize: '0.82rem' }}
              >
                Get In Touch
              </a>
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
                onMouseEnter={playHover}
                onClick={playClick}
                style={{ fontSize: '0.82rem' }}
              >
                GitHub Profile
              </a>
            </motion.div>
          </motion.div>

          {/* Right — quick profile card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="tactical-border val-card" style={{ padding: '2.5rem' }}>
              <div className="flex items-center gap-3 mb-8">
                <div style={{ width: '4px', height: '28px', background: '#FF4655', flexShrink: 0 }} />
                <span style={{
                  fontFamily: 'Rajdhani, sans-serif', fontWeight: 700,
                  fontSize: '1.05rem', letterSpacing: '0.14em',
                  textTransform: 'uppercase', color: '#ECE8E1',
                }}>
                  Quick Profile
                </span>
              </div>

              <div className="flex flex-col gap-7">
                {infoItems.map((item, i) => (
                  <div key={i} className="flex flex-col gap-1.5">
                    <span style={{
                      fontFamily: 'Share Tech Mono, monospace', fontSize: '0.65rem',
                      letterSpacing: '0.15em', color: '#FF4655', textTransform: 'uppercase',
                    }}>
                      {item.label}
                    </span>
                    <span style={{ color: 'rgba(236,232,225,0.82)', fontSize: '0.92rem' }}>
                      {item.value}
                    </span>
                    {i < infoItems.length - 1 && (
                      <div style={{ height: '1px', background: 'rgba(236,232,225,0.06)', marginTop: '0.6rem' }} />
                    )}
                  </div>
                ))}
              </div>

              <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid rgba(236,232,225,0.06)' }}>
                <span style={{
                  fontFamily: 'Share Tech Mono, monospace', fontSize: '0.65rem',
                  letterSpacing: '0.15em', color: '#FF4655', textTransform: 'uppercase',
                  display: 'block', marginBottom: '1rem',
                }}>
                  Soft Skills
                </span>
                <div className="flex flex-wrap gap-2">
                  {['Communication', 'Time Management', 'Problem Solving', 'Adaptability'].map(s => (
                    <span key={s} className="skill-chip">{s}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
