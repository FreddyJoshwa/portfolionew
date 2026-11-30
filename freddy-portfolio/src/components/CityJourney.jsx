import { useLayoutEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion, isMobile } from '../utils/gsapSetup';
import { assets } from '../data/portfolioData';
import { webPath } from './WebLine';
import AboutBuilding from './AboutBuilding';
import SkillsBuilding from './SkillsBuilding';
import ProjectsBuilding from './ProjectsBuilding';
import ExperienceBuilding from './ExperienceBuilding';

const HERO_X = 800;
const HERO_Y = 640;

const WEB_TARGETS = [
  { x: 260, y: 300 }, // → About (left)
  { x: 1360, y: 260 }, // → Skills (right)
  { x: 260, y: 280 }, // → Projects (left)
  { x: 1360, y: 240 }, // → Experience (right)
  { x: 800, y: 860 }, // → descent
];

export default function CityJourney() {
  const trackRef = useRef(null);
  const pinRef = useRef(null);
  const farRef = useRef(null);
  const nearRef = useRef(null);
  const heroWrapRef = useRef(null);
  const maskedImgRef = useRef(null);
  const faceImgRef = useRef(null);
  const sweepRef = useRef(null);
  const svgRef = useRef(null);
  const webRefs = [useRef(null), useRef(null), useRef(null), useRef(null), useRef(null)];
  const aboutRef = useRef(null);
  const skillsRef = useRef(null);
  const projectsRef = useRef(null);
  const experienceRef = useRef(null);

  const [projectsProgress, setProjectsProgress] = useState(0);
  const [experienceProgress, setExperienceProgress] = useState(0);
  const [reduced, setReduced] = useState(false);

  useLayoutEffect(() => {
    const isReduced = prefersReducedMotion();
    setReduced(isReduced);
    if (isReduced) {
      // Static fallback: everything simply visible, no scroll-jacking.
      gsap.set(faceImgRef.current, { opacity: 0 });
      [aboutRef, skillsRef, projectsRef, experienceRef].forEach((r) => {
        gsap.set(r.current, { opacity: 1, y: 0 });
      });
      setProjectsProgress(1);
      setExperienceProgress(1);
      return;
    }

    const mobile = isMobile();
    const panScale = mobile ? 0.5 : 1;

    const ctx = gsap.context(() => {
      gsap.set(faceImgRef.current, { opacity: 1 });
      gsap.set(sweepRef.current, { xPercent: -150, opacity: 0 });
      [aboutRef, skillsRef, projectsRef, experienceRef].forEach((r) => {
        gsap.set(r.current, { opacity: 0, y: 30 });
      });
      webRefs.forEach((r) => {
        gsap.set(r.current, { strokeDasharray: 1000, strokeDashoffset: 1000, opacity: 1 });
      });

      const TOTAL = 5.2;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: trackRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
          pin: pinRef.current,
          anticipatePin: 1,
          onUpdate: (self) => {
            const t = self.progress * TOTAL;
            if (t >= 2.8 && t <= 3.8) {
              setProjectsProgress(Math.min(1, Math.max(0, (t - 2.8) / 1)));
            } else if (t > 3.8) {
              setProjectsProgress(1);
            }
            if (t >= 3.8 && t <= 4.8) {
              setExperienceProgress(Math.min(1, Math.max(0, (t - 3.8) / 1)));
            } else if (t > 4.8) {
              setExperienceProgress(1);
            }
          },
        },
      });

      // continuous parallax city pan
      tl.to(nearRef.current, { xPercent: -22 * panScale, ease: 'none', duration: TOTAL }, 0);
      tl.to(farRef.current, { xPercent: -9 * panScale, ease: 'none', duration: TOTAL }, 0);

      const drawWeb = (ref, target, time) => {
        const d = webPath(HERO_X, HERO_Y, target.x, target.y, 60);
        ref.current?.setAttribute('d', d);
        tl.to(ref.current, { strokeDashoffset: 0, duration: 0.4, ease: 'power1.out' }, time)
          .to(ref.current, { opacity: 0, duration: 0.3 }, time + 0.55);
      };

      // ── Mask return + first web shoot ──────────────────────
      tl.to(sweepRef.current, { opacity: 1, duration: 0.01 }, 0.05)
        .to(sweepRef.current, { xPercent: 150, duration: 0.5, ease: 'power2.inOut' }, 0.05)
        .to(sweepRef.current, { opacity: 0, duration: 0.2 }, 0.5)
        .fromTo(
          faceImgRef.current,
          { opacity: 1 },
          { opacity: 0, duration: 0.45, ease: 'power2.out' },
          0.1
        );
      drawWeb(webRefs[0], WEB_TARGETS[0], 0.15);
      tl.to(heroWrapRef.current, { xPercent: -12 * panScale, rotate: -4, duration: 0.7, ease: 'power2.inOut' }, 0.15)
        .to(heroWrapRef.current, { rotate: 0, duration: 0.3 }, 0.85);

      // ── Building 1 — About ──────────────────────────────────
      tl.to(aboutRef.current, { opacity: 1, y: 0, duration: 0.5 }, 0.9)
        .to(aboutRef.current, { opacity: 0, y: -20, duration: 0.35 }, 1.65);

      // shoot to Skills
      drawWeb(webRefs[1], WEB_TARGETS[1], 1.7);
      tl.to(heroWrapRef.current, { xPercent: 12 * panScale, rotate: 4, duration: 0.6, ease: 'power2.inOut' }, 1.7)
        .to(heroWrapRef.current, { rotate: 0, duration: 0.3 }, 2.3);

      // ── Building 2 — Skills ─────────────────────────────────
      tl.to(skillsRef.current, { opacity: 1, y: 0, duration: 0.5 }, 1.9)
        .to(skillsRef.current, { opacity: 0, y: -20, duration: 0.35 }, 2.65);

      // shoot to Projects
      drawWeb(webRefs[2], WEB_TARGETS[2], 2.7);
      tl.to(heroWrapRef.current, { xPercent: -12 * panScale, rotate: -4, duration: 0.6, ease: 'power2.inOut' }, 2.7)
        .to(heroWrapRef.current, { rotate: 0, duration: 0.3 }, 3.3);

      // ── Building 3 — Projects ───────────────────────────────
      tl.to(projectsRef.current, { opacity: 1, y: 0, duration: 0.5 }, 2.9)
        .to(projectsRef.current, { opacity: 0, y: -20, duration: 0.35 }, 3.65);

      // shoot to Experience
      drawWeb(webRefs[3], WEB_TARGETS[3], 3.7);
      tl.to(heroWrapRef.current, { xPercent: 12 * panScale, rotate: 4, duration: 0.6, ease: 'power2.inOut' }, 3.7)
        .to(heroWrapRef.current, { rotate: 0, duration: 0.3 }, 4.3);

      // ── Building 4 — Experience ─────────────────────────────
      tl.to(experienceRef.current, { opacity: 1, y: 0, duration: 0.5 }, 3.9)
        .to(experienceRef.current, { opacity: 0, y: -20, duration: 0.35 }, 4.65);

      // ── Final web + descent prep ────────────────────────────
      drawWeb(webRefs[4], WEB_TARGETS[4], 4.75);
      tl.to(heroWrapRef.current, {
        xPercent: 0,
        yPercent: 18,
        scale: 0.92,
        duration: 0.4,
        ease: 'power2.in',
      }, 4.75);
    }, trackRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      className={`journey-track${reduced ? ' reduced' : ''}`}
      ref={trackRef}
      style={{ height: reduced ? 'auto' : '520vh' }}
    >
      <div className={reduced ? '' : 'pin-stage'} ref={pinRef} style={reduced ? { position: 'relative', minHeight: '100vh' } : undefined}>
        <div className="stage-layer" ref={farRef}>
          <img className="city-img city-far" src={assets.cityBackgroundFar} alt="" />
        </div>
        <div className="stage-layer" ref={nearRef}>
          <img className="city-img" src={assets.cityBackground} alt="City skyline, hero's route" />
        </div>
        <div className="fog-layer" />

        <svg ref={svgRef} className="web-line-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice">
          {webRefs.map((r, i) => (
            <path key={i} ref={r} />
          ))}
        </svg>

        <div className="hero-figure" ref={heroWrapRef} style={{ bottom: '10%' }}>
          <img ref={maskedImgRef} className="hero-img hero-img--masked" src={assets.heroMasked} alt="Freddy Joshwa, masked, swinging through the city" />
          <img ref={faceImgRef} className="hero-img hero-img--face" src={assets.heroFace} alt="" />
          <div ref={sweepRef} className="light-sweep" />
        </div>

        <AboutBuilding ref={aboutRef} />
        <SkillsBuilding ref={skillsRef} />
        <ProjectsBuilding ref={projectsRef} progress={projectsProgress} />
        <ExperienceBuilding ref={experienceRef} progress={experienceProgress} />

        <div className="vignette" />
      </div>
    </div>
  );
}
