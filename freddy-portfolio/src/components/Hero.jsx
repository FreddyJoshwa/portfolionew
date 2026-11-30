import { useLayoutEffect, useRef } from 'react';
import { gsap, prefersReducedMotion, isMobile } from '../utils/gsapSetup';
import { assets } from '../data/portfolioData';
import FaceReveal from './FaceReveal';

/**
 * The opening cinematic: night city → hero falls in → lands → name reveal
 * → face reveal → mask returns on first scroll → hands off to CityJourney.
 *
 * This plays as a single autoplaying GSAP timeline (not scroll-scrubbed) so
 * the "no portfolio cards yet" opening reads as a cinematic beat, not a
 * scroll gimmick. Scroll is soft-locked while it plays and released on
 * complete. A ScrollTrigger then handles the mask-return on first scroll.
 */
export default function Hero({ onIntroComplete }) {
  const stageRef = useRef(null);
  const cityNearRef = useRef(null);
  const cityFarRef = useRef(null);
  const heroFigureRef = useRef(null);
  const maskedImgRef = useRef(null);
  const faceImgRef = useRef(null);
  const lightSweepRef = useRef(null);
  const dustRef = useRef(null);
  const shadowRef = useRef(null);
  const nameFirstRef = useRef(null);
  const nameLastRef = useRef(null);
  const subtitleRef = useRef(null);
  const scrollCueRef = useRef(null);

  useLayoutEffect(() => {
    const reduced = prefersReducedMotion();
    const mobile = isMobile();
    const ctx = gsap.context(() => {
      gsap.set(subtitleRef.current, { y: 14 });
      gsap.set(lightSweepRef.current, { xPercent: -150, opacity: 0 });
      gsap.set(shadowRef.current, { opacity: 0 });
      gsap.set(dustRef.current, { opacity: 0, scale: 0.85 });

      if (reduced) {
        // Jump straight to the settled, face-revealed end state.
        gsap.set(heroFigureRef.current, { y: 0, rotate: 0, scale: 1 });
        gsap.set(faceImgRef.current, { opacity: 1 });
        gsap.set(shadowRef.current, { opacity: 1 });
        gsap.set(nameFirstRef.current, { opacity: 1, letterSpacing: '0.12em', y: 0 });
        gsap.set(nameLastRef.current, { opacity: 1, letterSpacing: '0.12em', y: 0 });
        gsap.set(subtitleRef.current, { opacity: 1, y: 0 });
        gsap.set(scrollCueRef.current, { opacity: 0.7 });
        onIntroComplete?.();
        return;
      }

      document.body.style.overflow = 'hidden';

      gsap.set(heroFigureRef.current, {
        y: mobile ? '-90vh' : '-120vh',
        rotate: -10,
        scale: mobile ? 0.7 : 0.6,
      });

      const tl = gsap.timeline({
        defaults: { ease: 'power2.out' },
        onComplete: () => {
          document.body.style.overflow = '';
          onIntroComplete?.();
        },
      });

      // Slow continuous push-in on the city for the whole opening.
      tl.to(
        [cityNearRef.current, cityFarRef.current],
        { scale: 1, duration: 2.6, ease: 'none' },
        0
      );

      // ── Fall ────────────────────────────────────────────────
      tl.to(heroFigureRef.current, {
        y: '0%',
        rotate: 3,
        scale: 1,
        duration: 1,
        ease: 'power2.in',
      }, 0.15)
        .fromTo(
          heroFigureRef.current,
          { filter: 'blur(0px)' },
          { filter: 'blur(2px)', duration: 0.45, ease: 'none' },
          0.15
        )
        .to(heroFigureRef.current, { filter: 'blur(0px)', duration: 0.25 }, 0.85);

      // ── Impact ──────────────────────────────────────────────
      const shakeAmt = mobile ? 3 : 7;
      tl.to(stageRef.current, { x: shakeAmt, duration: 0.05, repeat: 5, yoyo: true }, 1.05)
        .to(cityNearRef.current, { scale: 1.025, duration: 0.14, yoyo: true, repeat: 1 }, 1.05)
        .to(shadowRef.current, { opacity: 1, duration: 0.2 }, 1.05)
        .to(dustRef.current, { opacity: mobile ? 0.5 : 0.85, scale: 1.15, duration: 0.25 }, 1.05)
        .to(dustRef.current, { opacity: 0, duration: 0.7 }, 1.5)
        // bounce / crouch / settle
        .to(heroFigureRef.current, { scaleY: 0.85, scaleX: 1.08, y: 0, duration: 0.12 }, 1.05)
        .to(heroFigureRef.current, { scaleY: 1.04, scaleX: 0.98, duration: 0.16 }, 1.17)
        .to(heroFigureRef.current, { scaleY: 1, scaleX: 1, duration: 0.35, ease: 'elastic.out(1, 0.55)' }, 1.33);

      // ── Name reveal ─────────────────────────────────────────
      tl.fromTo(
        nameFirstRef.current,
        { opacity: 0, letterSpacing: '0.7em', y: 20 },
        { opacity: 1, letterSpacing: '0.12em', y: 0, duration: 0.75, ease: 'power3.out' },
        1.9
      ).fromTo(
        nameLastRef.current,
        { opacity: 0, letterSpacing: '0.7em', y: 20 },
        { opacity: 1, letterSpacing: '0.12em', y: 0, duration: 0.75, ease: 'power3.out' },
        2.1
      );

      // ── Face reveal ─────────────────────────────────────────
      tl.to(lightSweepRef.current, { opacity: 1, duration: 0.01 }, 3.0)
        .to(lightSweepRef.current, { xPercent: 150, duration: 0.6, ease: 'power2.inOut' }, 3.0)
        .to(lightSweepRef.current, { opacity: 0, duration: 0.2 }, 3.5)
        .fromTo(
          faceImgRef.current,
          { opacity: 0, scale: 1.04, filter: 'blur(6px)' },
          { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.6, ease: 'power2.out' },
          3.05
        )
        .to([cityNearRef.current, cityFarRef.current], { opacity: 0.65, duration: 0.6 }, 3.05);

      // ── Subtitle + hold ─────────────────────────────────────
      tl.to(subtitleRef.current, { opacity: 1, y: 0, duration: 0.6 }, 3.5)
        .to({}, { duration: 0.7 }) // cinematic pause
        .to(scrollCueRef.current, { opacity: 0.7, duration: 0.5 });
    }, stageRef);

    return () => {
      ctx.revert();
      document.body.style.overflow = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="pin-stage hero-stage" ref={stageRef}>
      <div className="stage-layer" ref={cityFarRef}>
        <img className="city-img city-far" src={assets.cityBackgroundFar} alt="" />
      </div>
      <div className="stage-layer" ref={cityNearRef}>
        <img className="city-img" src={assets.cityBackground} alt="Night city skyline" />
      </div>
      <div className="fog-layer" />

      <div className="ground-shadow" ref={shadowRef} />
      <div className="dust-figure" ref={dustRef}>
        <img src={assets.dust} alt="" />
      </div>

      <div className="hero-figure" ref={heroFigureRef}>
        <img
          ref={maskedImgRef}
          className="hero-img hero-img--masked"
          src={assets.heroMasked}
          alt="Freddy Joshwa, masked"
        />
        <img
          ref={faceImgRef}
          className="hero-img hero-img--face"
          src={assets.heroFace}
          alt="Freddy Joshwa"
        />
        <div ref={lightSweepRef} className="light-sweep" />
      </div>

      <FaceReveal
        nameFirstRef={nameFirstRef}
        nameLastRef={nameLastRef}
        subtitleRef={subtitleRef}
        scrollCueRef={scrollCueRef}
      />

      <div className="vignette" />
    </section>
  );
}
