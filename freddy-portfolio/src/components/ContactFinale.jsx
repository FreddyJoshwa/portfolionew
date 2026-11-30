import { useLayoutEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../utils/gsapSetup';
import { contact } from '../data/portfolioData';
import WebLine, { webPath } from './WebLine';

export default function ContactFinale() {
  const sectionRef = useRef(null);
  const panelRef = useRef(null);
  const strand1 = useRef(null);
  const strand2 = useRef(null);
  const [status, setStatus] = useState('idle');

  useLayoutEffect(() => {
    if (prefersReducedMotion()) {
      gsap.set(panelRef.current, { opacity: 1, y: 0 });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.set(panelRef.current, { opacity: 0, y: 40 });
      [strand1, strand2].forEach((r) => gsap.set(r.current, { strokeDasharray: 700, strokeDashoffset: 700 }));

      gsap.to(panelRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      });

      gsap.to([strand1.current, strand2.current], {
        strokeDashoffset: 0,
        duration: 1.1,
        ease: 'power1.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Placeholder submit handler — wire this up to your form backend
    // of choice (Formspree, EmailJS, a serverless function, etc).
    setStatus('sent');
  };

  return (
    <section className="scene contact-scene" ref={sectionRef} style={{ padding: '10vh 1.25rem 4vh', position: 'relative' }}>
      <svg className="web-line-svg" viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid slice" style={{ position: 'absolute' }}>
        <WebLine ref={strand1} d={webPath(0, 40, 480, 120, -30)} />
        <WebLine ref={strand2} d={webPath(1000, 30, 540, 110, -25)} />
      </svg>

      <div className="contact-panel" ref={panelRef}>
        <h2 className="contact-title">{contact.title}</h2>
        <p className="contact-subtitle">{contact.subtitle}</p>

        <form onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="name">Name</label>
            <input id="name" name="name" type="text" required autoComplete="name" />
          </div>
          <div className="form-field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" required autoComplete="email" />
          </div>
          <div className="form-field">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows={4} required />
          </div>
          <button className="send-btn" type="submit">
            {status === 'sent' ? 'Message sent ✓' : 'Send Message'}
          </button>
        </form>

        <div className="contact-links">
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <a href={contact.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </div>

      <p className="final-line">{contact.finalLine}</p>
    </section>
  );
}
