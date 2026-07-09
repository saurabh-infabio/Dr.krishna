import { useState, useEffect } from 'react';
import { CalendarCheck, Menu, X } from 'lucide-react';
import './Navbar.css';

const navLinks = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Advisory', href: '#advisory-practice' },
  { label: 'Insights', href: '#insights' },
  { label: 'Contact', href: '#contact' },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Close menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) setMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <nav className="site-navbar" aria-label="Primary navigation">
      <div className="navbar-shell">
        <a className="navbar-brand" href="#top" aria-label="Dr.Krishna home">
          Dr.Krishna
        </a>

        {/* Desktop links */}
        <div className="navbar-links" aria-hidden={menuOpen ? 'false' : undefined}>
          {navLinks.map((link) => (
            <a href={link.href} key={link.label}>
              {link.label}
            </a>
          ))}
        </div>

        <div className="navbar-end">
          <a className="navbar-cta" href="#contact">
            <CalendarCheck size={16} />
            <span className="navbar-cta-label">Consultation</span>
          </a>

          {/* Hamburger button — mobile only */}
          <button
            className="navbar-hamburger"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        id="mobile-menu"
        className={`navbar-mobile-menu${menuOpen ? ' is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="navbar-mobile-inner">
          {navLinks.map((link) => (
            <a
              href={link.href}
              key={link.label}
              className="navbar-mobile-link"
              onClick={handleLinkClick}
            >
              {link.label}
            </a>
          ))}
          <a
            className="button button-primary navbar-mobile-cta"
            href="#contact"
            onClick={handleLinkClick}
          >
            <CalendarCheck size={18} />
            Schedule a Consultation
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
