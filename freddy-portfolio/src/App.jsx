import { useCallback, useRef } from 'react';
import Hero from './components/Hero';
import CityJourney from './components/CityJourney';
import FinalLanding from './components/FinalLanding';
import ContactFinale from './components/ContactFinale';
import { ScrollTrigger } from './utils/gsapSetup';

export default function App() {
  const introDone = useRef(false);

  const handleIntroComplete = useCallback(() => {
    if (introDone.current) return;
    introDone.current = true;
    // Layout may have shifted while scroll was locked — resync ScrollTrigger.
    ScrollTrigger.refresh();
  }, []);

  return (
    <div className="app">
      <Hero onIntroComplete={handleIntroComplete} />
      <CityJourney />
      <FinalLanding />
      <ContactFinale />
    </div>
  );
}
