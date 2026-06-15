import React from 'react';
import projectAtm from '../assets/project-atm.png';
import projectQuiz from '../assets/project-quiz.png';
import projectRestaurant from '../assets/project-restaurant.png';
import projectEvent from '../assets/project-event.png';
import './Projects.css';

const projectImages = {
  'project-atm.png': projectAtm,
  'project-quiz.png': projectQuiz,
  'project-restaurant.png': projectRestaurant,
  'project-event.png': projectEvent
};

function Projects({ projects }) {
  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <p className="section-kicker projects-kicker">Selected work</p>
        <h2 className="section-title">Projects</h2>
        <p className="section-lead">
          A focused collection of academic and software delivery projects showing technical coordination,
          planning, and implementation awareness.
        </p>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <article key={project.name} className="project-card card reveal" style={{ transitionDelay: `${index * 80}ms` }}>
              <div className="project-image-wrap">
                <img
                  className="project-image"
                  src={projectImages[project.image] || projectAtm}
                  alt={`${project.name} interface concept`}
                />
              </div>
              <div className="project-content">
                <div className="project-meta">
                  <span>{project.role || 'Project Lead'}</span>
                </div>
                <h3 className="project-title">{project.name}</h3>
                <p className="project-description">{project.description}</p>
                <div className="tech-list" aria-label={`${project.name} technologies`}>
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
