import { CalendarCheck } from 'lucide-react';
import './Navbar.css';

const navLinks = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Advisory', href: '#advisory-practice' },
  { label: 'Insights', href: '#insights' },
  { label: 'Contact', href: '#contact' },
];

function Navbar() {
  return (
    <nav className="site-navbar" aria-label="Primary navigation">
      <div className="navbar-shell">
        <a className="navbar-brand" href="#top" aria-label="Dr.Krishna home">
          Dr.Krishna
        </a>
        <div className="navbar-links">
          {navLinks.map((link) => (
            <a href={link.href} key={link.label}>
              {link.label}
            </a>
          ))}
        </div>
        <a className="navbar-cta" href="#contact">
          <CalendarCheck size={16} />
          Consultation
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
