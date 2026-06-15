import React from 'react';
import './Experience.css';

function Experience({ experience }) {
  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <p className="section-kicker experience-kicker">Career path</p>
        <h2 className="section-title">Experience</h2>
        <p className="section-lead">
          Hands-on coordination across software teams, client communication, Agile execution, and delivery tracking.
        </p>

        <div className="timeline">
          {experience.map((item, index) => (
            <article className="timeline-item reveal" style={{ transitionDelay: `${index * 100}ms` }} key={`${item.company}-${item.role}`}>
              <div className="timeline-marker" />
              <div className="timeline-content card">
                <div className="timeline-heading">
                  <span className="timeline-company">{item.company}</span>
                  {item.endDate === 'Present' && <span className="current-badge">Current</span>}
                </div>
                <h3 className="timeline-title">{item.role}</h3>
                <span className="timeline-date">
                  {item.startDate} - {item.endDate}
                </span>
                <ul className="timeline-responsibilities">
                  {item.responsibilities.map((resp) => (
                    <li key={resp}>{resp}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
