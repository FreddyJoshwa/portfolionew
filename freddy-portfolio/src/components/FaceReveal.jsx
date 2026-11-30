import { hero } from '../data/portfolioData';

/**
 * Presentational only. Hero.jsx owns the master GSAP timeline and animates
 * these nodes directly through the refs passed in — that keeps one
 * continuous, precisely-sequenced timeline instead of two components
 * fighting over the same moment.
 */
export default function FaceReveal({
  nameFirstRef,
  nameLastRef,
  subtitleRef,
  scrollCueRef,
}) {
  return (
    <>
      <div className="name-reveal" aria-hidden="true">
        <span ref={nameFirstRef} className="name-line name-line--first">
          {hero.firstName}
        </span>
        <span ref={nameLastRef} className="name-line name-line--last">
          {hero.lastName}
        </span>
      </div>

      <p ref={subtitleRef} className="hero-subtitle">
        {hero.subtitle}
      </p>

      <p ref={scrollCueRef} className="scroll-cue">
        Scroll to swing in ↓
      </p>
    </>
  );
}
