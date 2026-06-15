import React from 'react';
import './Footer.css';

function Footer({ contact }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-container">
        <p className="footer-copy">(c) {currentYear} Rehan Akram. All rights reserved.</p>
        <p className="footer-contact">
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <span>{contact.phone}</span>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
