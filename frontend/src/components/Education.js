import React from 'react';
import './Education.css';

function Education({ education }) {
  return (
    <section id="education" className="section education-section">
      <div className="container">
        <p className="section-kicker education-kicker">Academic foundation</p>
        <h2 className="section-title">Education</h2>
        <div className="education-list">
          {education.map((ed, index) => (
            <article key={`${ed.degree}-${ed.institution}`} className="education-item card reveal" style={{ transitionDelay: `${index * 90}ms` }}>
              <span className="education-date">
                {ed.startDate} - {ed.endDate}
              </span>
              <h3 className="education-degree">{ed.degree}</h3>
              <p className="education-institution">{ed.institution}</p>
              <p className="education-location">{ed.location}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
