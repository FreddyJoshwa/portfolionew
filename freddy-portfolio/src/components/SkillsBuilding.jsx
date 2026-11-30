import { forwardRef } from 'react';
import { skills } from '../data/portfolioData';

const SkillsBuilding = forwardRef(function SkillsBuilding(_, ref) {
  return (
    <div ref={ref} className="building-panel skills-panel" style={{ right: '6%', top: '14%' }}>
      <span className="panel-eyebrow">Lit Windows · Building 02</span>
      <h2 className="panel-title">MY POWERS</h2>
      <div className="hud-grid">
        {skills.map((skill) => (
          <div key={skill.id} className="hud-node" title={`${skill.label} — ${skill.level}%`}>
            {skill.label}
          </div>
        ))}
      </div>
    </div>
  );
});

export default SkillsBuilding;
