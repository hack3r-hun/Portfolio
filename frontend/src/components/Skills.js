import React from 'react';
import './Skills.css';

function Skills({ skills }) {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <p className="section-kicker skills-kicker">Capabilities</p>
        <h2 className="section-title">Skills</h2>
        <p className="section-lead">
          A practical mix of project management, technical literacy, and delivery tools.
        </p>

        <div className="skills-grid">
          {skills.map((category, index) => (
            <article key={category.category} className="skill-category card reveal" style={{ transitionDelay: `${index * 45}ms` }}>
              <h3 className="skill-title">{category.category}</h3>
              <div className="skill-list">
                {category.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
