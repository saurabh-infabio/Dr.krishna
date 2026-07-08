import { Mail, Phone } from 'lucide-react';
import './Footer.css';

function LinkedInIcon() {
  return (
    <svg className="linkedin-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="7.15" cy="6.35" r="1.65" />
      <path d="M5.65 9.2h3v9.15h-3z" />
      <path d="M11.05 9.2h2.85v1.24c0.55-0.82 1.55-1.48 3.13-1.48 3.03 0 4.32 1.89 4.32 5.19v4.2h-3v-3.86c0-1.7-0.5-2.76-1.79-2.76-1.46 0-2.51 1.06-2.51 2.96v3.66h-3z" />
    </svg>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-grid">
        <div className="footer-brand">
          <a className="footer-logo" href="#top" aria-label="Dr. Krishan Singh home">
            Dr.Krishna
          </a>
          <p className="footer-manifesto">
            Building Organizations Where Leadership Inspires, People Thrive, and Businesses Endure.
          </p>
        </div>
        <nav className="footer-links" aria-label="Quick Links">
          <h2>Quick Links</h2>
          <a href="#about">About</a>
          <a href="#advisory-practice">Advisory Practice</a>
          <a href="#insights">Thought Leadership</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="footer-contact">
          <h2>Contact</h2>
          <a href="mailto:contact@example.com">
            <Mail size={16} />
            contact@example.com
          </a>
          <a href="tel:+910000000000">
            <Phone size={16} />
            +91 00000 00000
          </a>
          <div className="social-icons" aria-label="Social Icons Placeholder">
            <a
              href="https://www.linkedin.com/in/dr-krishan-singh-9b4b3840/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Dr.Krishna on LinkedIn"
            >
              <LinkedInIcon />
            </a>
          </div>
        </div>
      </div>
      <div className="section-shell footer-bottom">
        <span>(c) 2026 Dr.Krishna. All rights reserved.</span>
      </div>
    </footer>
  );
}

export default Footer;
