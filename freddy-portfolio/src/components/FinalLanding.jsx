import { useLayoutEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../utils/gsapSetup';
import { assets } from '../data/portfolioData';

export default function FinalLanding() {
  const trackRef = useRef(null);
  const pinRef = useRef(null);
  const cityRef = useRef(null);
  const heroRef = useRef(null);
  const shadowRef = useRef(null);
  const [reduced, setReduced] = useState(false);

  useLayoutEffect(() => {
    const isReduced = prefersReducedMotion();
    setReduced(isReduced);
    if (isReduced) {
      gsap.set(heroRef.current, { opacity: 1, y: 0, scale: 1 });
      gsap.set(shadowRef.current, { opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(heroRef.current, { y: '-60vh', scale: 0.75, opacity: 1 });
      gsap.set(shadowRef.current, { opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: trackRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
          pin: pinRef.current,
          anticipatePin: 1,
        },
      });

      tl.to(heroRef.current, { y: '0%', scale: 1, duration: 1.6, ease: 'power2.in' }, 0)
        .to(cityRef.current, { y: '4%', duration: 1.6, ease: 'none' }, 0)
        .to(heroRef.current, { scaleY: 0.9, duration: 0.15 }, 1.5)
        .to(heroRef.current, { scaleY: 1, duration: 0.25, ease: 'elastic.out(1, 0.5)' }, 1.65)
        .to(shadowRef.current, { opacity: 1, duration: 0.3 }, 1.5)
        .to([pinRef.current], { scale: 0.94, duration: 0.8, ease: 'power1.inOut' }, 2.0);
    }, trackRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="journey-track" ref={trackRef} style={{ height: reduced ? 'auto' : '260vh' }}>
      <div className={reduced ? '' : 'pin-stage'} ref={pinRef} style={reduced ? { position: 'relative', minHeight: '80vh' } : undefined}>
        <div className="stage-layer" ref={cityRef}>
          <img className="city-img" src={assets.cityBackground} alt="City skyline below" />
        </div>
        <div className="fog-layer" />
        <div className="ground-shadow" ref={shadowRef} style={{ bottom: '9%' }} />
        <div className="back-hero-figure" ref={heroRef}>
          <img src={assets.heroBack} alt="Freddy Joshwa, back turned, watching over the city" style={{ width: '100%', display: 'block' }} />
        </div>
        <div className="vignette" />
      </div>
    </div>
  );
}
