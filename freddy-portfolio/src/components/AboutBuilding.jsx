import { forwardRef } from 'react';
import { about } from '../data/portfolioData';

const AboutBuilding = forwardRef(function AboutBuilding(_, ref) {
  return (
    <div ref={ref} className="building-panel about-panel" style={{ left: '8%', top: '18%' }}>
      <span className="panel-eyebrow">Rooftop Panel · Building 01</span>
      <h2 className="panel-title">{about.title}</h2>
      <div className="panel-body">
        <p>
          <strong>Intro. </strong>
          {about.intro}
        </p>
        <p>
          <strong>What I do. </strong>
          {about.whatIDo}
        </p>
        <p>
          <strong>Interests. </strong>
          {about.interests}
        </p>
        <p>
          <strong>Journey. </strong>
          {about.journey}
        </p>
      </div>
    </div>
  );
});

export default AboutBuilding;
