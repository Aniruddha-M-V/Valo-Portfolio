import React from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from '../ui/SectionWrapper';
import SectionHeader from '../ui/SectionHeader';
import { achievements } from '../../data/portfolioData';

const TAG_COLORS = {
  Experience:   { bg: 'rgba(255,70,85,0.1)',  border: 'rgba(255,70,85,0.3)',  color: '#FF4655' },
  Certification:{ bg: 'rgba(100,180,255,0.1)', border: 'rgba(100,180,255,0.3)', color: '#6ab4ff' },
  Achievement:  { bg: 'rgba(255,200,70,0.1)',  border: 'rgba(255,200,70,0.3)',  color: '#ffc846' },
  Hackathon:    { bg: 'rgba(120,220,150,0.1)', border: 'rgba(120,220,150,0.3)', color: '#78dc96' },
  Competition:  { bg: 'rgba(200,120,255,0.1)', border: 'rgba(200,120,255,0.3)', color: '#c878ff' },
};

export default function Achievements() {
  return (
    <SectionWrapper id="achievements" style={{ background: '#0F1923' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <SectionHeader label="Recognition & Milestones" title="Achievements" />

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          variants={{ show: { transition: { staggerChildren: 0.1 } } }}
        >
          {achievements.map((item) => {
            const tagStyle = TAG_COLORS[item.tag] || TAG_COLORS['Achievement'];
            return (
              <motion.article
                key={item.id}
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
                }}
                className="val-card tactical-border"
                style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}
              >
                {/* Top row: icon + tag */}
                <div className="flex items-center justify-between">
                  <span style={{ fontSize: '1.3rem', color: '#FF4655' }}>{item.icon}</span>
                  <span
                    style={{
                      fontFamily: 'Share Tech Mono, monospace',
                      fontSize: '0.6rem',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      padding: '0.15rem 0.55rem',
                      background: tagStyle.bg,
                      border: `1px solid ${tagStyle.border}`,
                      color: tagStyle.color,
                    }}
                  >
                    {item.tag}
                  </span>
                </div>

                {/* Title */}
                <div>
                  <h3
                    style={{
                      fontFamily: 'Rajdhani, sans-serif',
                      fontWeight: 700,
                      fontSize: '1rem',
                      letterSpacing: '0.05em',
                      textTransform: 'uppercase',
                      color: '#ECE8E1',
                      marginBottom: '0.2rem',
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: 'Share Tech Mono, monospace',
                      fontSize: '0.65rem',
                      color: '#FF4655',
                      letterSpacing: '0.08em',
                    }}
                  >
                    {item.subtitle}
                  </p>
                </div>

                {/* Divider */}
                <div style={{ height: '1px', background: 'rgba(236,232,225,0.06)' }} />

                {/* Description */}
                <p style={{ color: 'rgba(236,232,225,0.6)', fontSize: '0.85rem', lineHeight: '1.65', flex: 1 }}>
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
