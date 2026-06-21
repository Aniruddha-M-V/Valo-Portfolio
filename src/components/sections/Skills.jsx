import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from '../ui/SectionWrapper';
import SectionHeader from '../ui/SectionHeader';
import { skills } from '../../data/portfolioData';
import { playHover } from '../../sound/soundEngine';

const CATEGORY_ICONS = {
  'Frontend':        '◈',
  'Backend':         '⬡',
  'Database':        '◉',
  'Tools':           '◈',
  'Languages':       '⬡',
  'CS Fundamentals': '◉',
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export default function Skills() {
  return (
    <SectionWrapper id="skills" style={{ background: '#131f2b' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <SectionHeader label="Technical Skills" title="Skills" />

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          variants={{ show: { transition: { staggerChildren: 0.1 } } }}
        >
          {skills.map(group => (
            <motion.div
              key={group.category}
              variants={cardVariants}
              className="val-card tactical-border"
              style={{ padding: '2rem' }}
              onMouseEnter={playHover}
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-5">
                <span style={{ color: '#FF4655', fontSize: '1.1rem' }}>
                  {CATEGORY_ICONS[group.category] || '◈'}
                </span>
                <h3 style={{
                  fontFamily: 'Rajdhani, sans-serif', fontWeight: 700,
                  fontSize: '0.95rem', letterSpacing: '0.12em',
                  textTransform: 'uppercase', color: '#ECE8E1',
                }}>
                  {group.category}
                </h3>
              </div>

              <div style={{ width: '32px', height: '2px', background: '#FF4655', marginBottom: '1.5rem' }} />

              <div className="flex flex-wrap gap-2">
                {group.items.map(skill => (
                  <span key={skill} className="skill-chip">{skill}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
