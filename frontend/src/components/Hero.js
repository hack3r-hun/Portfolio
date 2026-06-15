import React from 'react';
import heroVisual from '../assets/hero-visual.png';
import './Hero.css';

function Hero({ name, title, summary }) {
  const highlights = ['Agile Delivery', 'Client Communication', 'Technical Teams'];

  return (
    <section id="hero" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="section-kicker">Software delivery portfolio</p>
          <h1 className="hero-title">{name}</h1>
          <h2 className="hero-subtitle">{title}</h2>
          <p className="hero-description">{summary}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View Projects
            </a>
            <a href="#contact" className="btn btn-ghost">
              Contact Me
            </a>
          </div>

          <div className="hero-highlights" aria-label="Professional strengths">
            {highlights.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>

        <div className="hero-visual-wrap" aria-hidden="true">
          <img className="hero-visual" src={heroVisual} alt="" />
          <div className="hero-metric hero-metric-top">
            <strong>Agile</strong>
            <span>Delivery focus</span>
          </div>
          <div className="hero-metric hero-metric-bottom">
            <strong>PM</strong>
            <span>Technical coordination</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
