import { forwardRef } from 'react';
import { journey } from '../data/portfolioData';

const ExperienceBuilding = forwardRef(function ExperienceBuilding({ progress = 0 }, ref) {
  const activeCount = Math.max(1, Math.ceil(progress * journey.length));

  return (
    <div ref={ref} className="building-panel experience-panel" style={{ right: '7%', top: '10%' }}>
      <span className="panel-eyebrow">Vertical Floors · Building 04</span>
      <h2 className="panel-title">MY JOURNEY</h2>
      <div className="timeline">
        {journey.map((item, i) => (
          <div key={item.id} className={`timeline-item ${i < activeCount ? 'active' : ''}`}>
            <span className="timeline-label">{item.label}</span>
            <p className="timeline-title">{item.title}</p>
            <p className="timeline-detail">{item.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
});

export default ExperienceBuilding;
