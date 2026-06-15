import React from 'react';
import './Certifications.css';

function Certifications({ certifications }) {
  return (
    <section id="certifications" className="section certifications-section">
      <div className="container">
        <p className="section-kicker certifications-kicker">Credentials</p>
        <h2 className="section-title">Certifications</h2>
        <ul className="cert-list">
          {certifications.map((cert, index) => (
            <li key={cert.title} className="cert-item card reveal" style={{ transitionDelay: `${index * 70}ms` }}>
              <span className="cert-badge">CERT</span>
              <span className="cert-title">{cert.title}</span>
              <span className="cert-year">{cert.year}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Certifications;
