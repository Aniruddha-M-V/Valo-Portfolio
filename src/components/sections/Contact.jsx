import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import SectionWrapper from '../ui/SectionWrapper';
import SectionHeader from '../ui/SectionHeader';
import { personal } from '../../data/portfolioData';

// ============================================================
// Social links
// ============================================================
const SOCIALS = [
  {
    id: 'github',
    label: 'GitHub',
    href: personal.github,
    description: 'View my repositories',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
      </svg>
    ),
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: personal.linkedin,
    description: 'Connect with me',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    id: 'email',
    label: 'Email',
    href: `mailto:${personal.email}`,
    description: personal.email,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="4" width="20" height="16" rx="2"/>
        <path d="M2 7l10 7 10-7"/>
      </svg>
    ),
  },
];

// ============================================================
// Toast notification
// ============================================================
function Toast({ message, type }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10 }}
      style={{
        position: 'fixed',
        bottom: '2rem',
        right: '2rem',
        zIndex: 9000,
        background: type === 'success' ? 'rgba(15,25,35,0.95)' : 'rgba(30,10,10,0.95)',
        border: `1px solid ${type === 'success' ? 'rgba(255,70,85,0.5)' : 'rgba(200,50,50,0.4)'}`,
        backdropFilter: 'blur(12px)',
        padding: '1rem 1.5rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        maxWidth: '340px',
      }}
    >
      <span style={{ color: type === 'success' ? '#FF4655' : '#ff6b6b', fontSize: '1.1rem' }}>
        {type === 'success' ? '✓' : '✕'}
      </span>
      <p style={{ color: '#ECE8E1', fontSize: '0.875rem', lineHeight: '1.5' }}>{message}</p>
    </motion.div>
  );
}

// ============================================================
// Contact Section
// ============================================================
export default function Contact() {
  const formRef = useRef(null);
  const [fields, setFields] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null); // 'sending' | 'success' | 'error'
  const [toast, setToast] = useState(null);

  const showToast = (message, type) => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4500);
  };

  const handleChange = e => {
    setFields(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!fields.name || !fields.email || !fields.message) {
      showToast('Please fill in all fields.', 'error');
      return;
    }

    setStatus('sending');

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );
      setStatus('success');
      setFields({ name: '', email: '', message: '' });
      showToast('Message sent. I\'ll get back to you soon.', 'success');
    } catch (err) {
      setStatus('error');
      showToast('Something went wrong. Please try emailing me directly.', 'error');
    }
  };

  return (
    <>
      <SectionWrapper id="contact" style={{ background: '#131f2b' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
          <SectionHeader label="Get In Touch" title="Contact" />

          <div className="grid md:grid-cols-2 gap-14 items-start">
            {/* Left — form */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <p style={{ color: 'rgba(236,232,225,0.65)', fontSize: '0.95rem', lineHeight: '1.75', marginBottom: '2rem' }}>
                I'm currently open to internship and entry-level opportunities. If you have a project, question, or just want to say hi — drop me a message.
              </p>

              <form ref={formRef} onSubmit={handleSubmit} noValidate>
                <div className="flex flex-col gap-5">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="name"
                      style={{
                        display: 'block',
                        fontFamily: 'Share Tech Mono, monospace',
                        fontSize: '0.65rem',
                        letterSpacing: '0.15em',
                        color: '#FF4655',
                        textTransform: 'uppercase',
                        marginBottom: '0.4rem',
                      }}
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Your name"
                      value={fields.name}
                      onChange={handleChange}
                      className="val-input"
                      autoComplete="name"
                      required
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      style={{
                        display: 'block',
                        fontFamily: 'Share Tech Mono, monospace',
                        fontSize: '0.65rem',
                        letterSpacing: '0.15em',
                        color: '#FF4655',
                        textTransform: 'uppercase',
                        marginBottom: '0.4rem',
                      }}
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="your@email.com"
                      value={fields.email}
                      onChange={handleChange}
                      className="val-input"
                      autoComplete="email"
                      required
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      style={{
                        display: 'block',
                        fontFamily: 'Share Tech Mono, monospace',
                        fontSize: '0.65rem',
                        letterSpacing: '0.15em',
                        color: '#FF4655',
                        textTransform: 'uppercase',
                        marginBottom: '0.4rem',
                      }}
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      placeholder="Your message..."
                      value={fields.message}
                      onChange={handleChange}
                      className="val-input"
                      rows={5}
                      style={{ resize: 'vertical', minHeight: '130px' }}
                      required
                    />
                  </div>

                  {/* Submit */}
                  <motion.button
                    type="submit"
                    className="btn-primary"
                    style={{ alignSelf: 'flex-start', marginTop: '0.5rem', minWidth: '160px' }}
                    disabled={status === 'sending'}
                    whileTap={{ scale: 0.98 }}
                  >
                    {status === 'sending' ? 'Sending...' : 'Send Message'}
                    {status !== 'sending' && (
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                        <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </motion.button>
                </div>
              </form>
            </motion.div>

            {/* Right — social links */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-5"
            >
              {/* Header */}
              <div>
                <div style={{ width: '40px', height: '2px', background: '#FF4655', marginBottom: '1rem' }} />
                <h3
                  style={{
                    fontFamily: 'Rajdhani, sans-serif',
                    fontWeight: 700,
                    fontSize: '1rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: '#ECE8E1',
                    marginBottom: '0.5rem',
                  }}
                >
                  Find Me Online
                </h3>
                <p style={{ color: 'rgba(236,232,225,0.5)', fontSize: '0.875rem' }}>
                  Connect via any of the platforms below.
                </p>
              </div>

              {/* Social cards */}
              {SOCIALS.map((s, i) => (
                <motion.a
                  key={s.id}
                  href={s.href}
                  target={s.id !== 'email' ? '_blank' : undefined}
                  rel={s.id !== 'email' ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="val-card tactical-border no-underline"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1.25rem',
                    padding: '1.1rem 1.25rem',
                    textDecoration: 'none',
                  }}
                  whileHover={{ x: 6 }}
                >
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      background: 'rgba(255,70,85,0.08)',
                      border: '1px solid rgba(255,70,85,0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#FF4655',
                      flexShrink: 0,
                    }}
                  >
                    {s.icon}
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: 'Rajdhani, sans-serif',
                        fontWeight: 700,
                        fontSize: '0.95rem',
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        color: '#ECE8E1',
                        marginBottom: '0.15rem',
                      }}
                    >
                      {s.label}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'rgba(236,232,225,0.45)' }}>
                      {s.description}
                    </div>
                  </div>
                  <div style={{ marginLeft: 'auto', color: 'rgba(255,70,85,0.5)' }}>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </motion.a>
              ))}

              {/* Direct email note */}
              <div
                style={{
                  padding: '1rem',
                  background: 'rgba(255,70,85,0.05)',
                  border: '1px solid rgba(255,70,85,0.15)',
                  marginTop: '0.5rem',
                }}
              >
                <p
                  style={{
                    fontFamily: 'Share Tech Mono, monospace',
                    fontSize: '0.68rem',
                    color: 'rgba(236,232,225,0.45)',
                    letterSpacing: '0.06em',
                    lineHeight: '1.6',
                  }}
                >
                  Prefer email? Write directly to{' '}
                  <a
                    href={`mailto:${personal.email}`}
                    style={{ color: '#FF4655', textDecoration: 'none' }}
                  >
                    {personal.email}
                  </a>
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </SectionWrapper>

      {/* Footer */}
      <footer
        style={{
          background: 'var(--val-dark)',
          borderTop: '1px solid rgba(236,232,225,0.05)',
          padding: '2rem',
          textAlign: 'center',
        }}
      >
        <p
          style={{
            fontFamily: 'Share Tech Mono, monospace',
            fontSize: '0.68rem',
            color: 'rgba(236,232,225,0.25)',
            letterSpacing: '0.12em',
          }}
        >
          © {new Date().getFullYear()} Aniruddha M V — Built with React & Vite
        </p>
      </footer>

      {/* Toast */}
      <AnimatePresence>
        {toast && <Toast key="toast" message={toast.message} type={toast.type} />}
      </AnimatePresence>
    </>
  );
}
