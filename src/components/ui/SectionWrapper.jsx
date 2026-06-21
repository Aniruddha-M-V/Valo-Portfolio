import React from 'react';
import { motion } from 'framer-motion';

/**
 * SectionWrapper
 * - 160px top / 160px bottom padding  → sections breathe, feel page-like
 * - minHeight: 100vh                  → each section is its own screen
 * - scrollMarginTop: 64px             → accounts for fixed navbar
 * - NO flex centering → content is top-aligned so headings are visible
 *   immediately when a nav link is clicked
 */
export default function SectionWrapper({ id, children, className = '', style = {} }) {
  return (
    <motion.section
      id={id}
      className={`relative ${className}`}
      style={{
        paddingTop: '140px',
        paddingBottom: '160px',
        paddingLeft: '1.5rem',
        paddingRight: '1.5rem',
        minHeight: '100vh',
        scrollMarginTop: '64px',
        overflowX: 'hidden',
        ...style,
      }}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.section>
  );
}
