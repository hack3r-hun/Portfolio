import React, { useState } from 'react';
import './Contact.css';

function Contact({ contact }) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);

    const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:3001';

    fetch(`${apiUrl}/api/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    })
      .then((res) => res.json())
      .then((data) => {
        setStatus({ type: 'success', message: data.message || 'Message sent successfully.' });
        setFormData({ name: '', email: '', message: '' });
      })
      .catch(() => {
        setStatus({ type: 'error', message: 'There was a problem submitting the form.' });
      })
      .finally(() => setSubmitting(false));
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <p className="section-kicker contact-kicker">Contact</p>
        <h2 className="section-title">Let us discuss delivery</h2>
        <p className="section-lead">
          Reach out for project coordination, technical planning, or software delivery collaboration.
        </p>

        <div className="contact-wrapper">
          <div className="contact-details card reveal">
            <a href={`mailto:${contact.email}`}>
              <span>Email</span>
              {contact.email}
            </a>
            <a href={`tel:${contact.phone}`}>
              <span>Phone</span>
              {contact.phone}
            </a>
            <p>
              <span>Location</span>
              {contact.location}
            </p>
            {contact.linkedin && (
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
                <span>LinkedIn</span>
                rehan-akram
              </a>
            )}
          </div>

          <form className="contact-form card reveal" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="5" value={formData.message} onChange={handleChange} required />
            </div>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Sending...' : 'Send Message'}
            </button>
            {status && <p className={`form-status ${status.type}`}>{status.message}</p>}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
