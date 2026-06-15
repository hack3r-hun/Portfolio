import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [resumeData, setResumeData] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [loadError, setLoadError] = useState(false);

  // Fetch resume data from backend API
  useEffect(() => {
    const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:3001';

    fetch(`${apiUrl}/api/resume`)
      .then((res) => res.json())
      .then((data) => setResumeData(data))
      .catch((err) => {
        console.error('Failed to fetch resume data:', err);
        setLoadError(true);
      });
  }, []);

  // Toggle dark/light mode by toggling a class on the html element
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    const revealItems = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [resumeData]);

  if (loadError) {
    return (
      <div className="app-status">
        <p>Portfolio data could not be loaded. Please start the backend server and refresh.</p>
      </div>
    );
  }

  if (!resumeData) {
    return (
      <div className="app-status">
        <div className="loader-ring" />
        <p>Loading portfolio...</p>
      </div>
    );
  }

  return (
    <>
      <Navbar darkMode={darkMode} onToggleDarkMode={() => setDarkMode(!darkMode)} />
      <Hero name={resumeData.name} title={resumeData.title} summary={resumeData.summary} />
      <main>
        <About summary={resumeData.summary} contact={resumeData.contact} />
        <Experience experience={resumeData.experience} />
        <Projects projects={resumeData.projects} />
        <Skills skills={resumeData.skills} />
        <Education education={resumeData.education} />
        <Certifications certifications={resumeData.certifications} />
        <Contact contact={resumeData.contact} />
      </main>
      <Footer contact={resumeData.contact} />
    </>
  );
}

export default App;
