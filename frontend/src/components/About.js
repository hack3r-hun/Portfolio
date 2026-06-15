import React from 'react';
import './About.css';

function About({ summary, contact }) {
  const strengths = [
    ['Planning', 'Turning requirements into practical sprint plans and delivery milestones.'],
    ['Coordination', 'Keeping developers, clients, and stakeholders aligned through clear communication.'],
    ['Delivery', 'Tracking progress, removing blockers, and protecting scope, time, and quality.']
  ];

  return (
    <section id="about" className="section about-section">
      <div className="container about-grid">
        <div className="about-copy reveal">
          <p className="section-kicker">About</p>
          <h2 className="section-title about-title">Built for organized software delivery</h2>
          <p className="about-summary">{summary}</p>
        </div>

        <div className="about-panel card reveal">
          <div className="about-contact-row">
            <span>Email</span>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
          <div className="about-contact-row">
            <span>Phone</span>
            <a href={`tel:${contact.phone}`}>{contact.phone}</a>
          </div>
          <div className="about-contact-row">
            <span>Location</span>
            <p>{contact.location}</p>
          </div>
          {contact.linkedin && (
            <div className="about-contact-row">
              <span>LinkedIn</span>
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
                rehan-akram
              </a>
            </div>
          )}
        </div>

        <div className="about-strengths">
          {strengths.map(([title, text], index) => (
            <article className="strength-card card reveal" style={{ transitionDelay: `${index * 80}ms` }} key={title}>
              <span className="strength-index">0{index + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
