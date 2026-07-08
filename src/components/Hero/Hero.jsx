import { ArrowRight, CalendarCheck } from 'lucide-react';
import './Hero.css';
import  heroimgkrishna from '../../assets/heroKrishnaImg.png'

function Hero() {
  return (
    <header className="hero" id="top">
      {/* <div className="hero-shape hero-shape-one" /> */}
      <div className="hero-shape hero-shape-two" />
      <div className="hero-shell">
        <section className="hero-content reveal fade-right" aria-labelledby="hero-title">
          <span className="eyebrow">Executive Leadership Advisory</span>
          <h1 id="hero-title">When Business Challenges Become People Challenges, Leadership Matters Most.</h1>
          <div className="hero-copy">
            <p>
              Business transformation is rarely limited by strategy. More often, it is shaped by the quality of leadership, the strength of organizational culture, and the trust that exists between people and the business they serve.
            </p>
            <p>
              With over three decades of experience advising leadership teams, navigating complex industrial environments, and building high-performing organizations, Dr. Krishan Singh partners with business leaders to solve the people challenges that determine long-term business success.
            </p>
            <p>
              Whether guiding leadership through transformation, strengthening industrial harmony, or designing future-ready people strategies, every engagement is grounded in one principle:
            </p>
            <p className="hero-principle">
              Sustainable business performance begins with capable leadership and trusted relationships.
            </p>
          </div>
          <div className="hero-actions" aria-label="Primary actions">
            <a className="button button-primary" href="#contact">
              <CalendarCheck size={18} />
              Schedule a Strategic Consultation
            </a>
            <a className="button button-secondary" href="#advisory-practice">
              Explore Advisory Practice
              <ArrowRight size={18} />
            </a>
          </div>
        </section>
        <aside className="hero-visual reveal fade-left" aria-label="Dr. Krishan Singh photo placeholder">
          <div className="photo-placeholder">
            <img src={heroimgkrishna} alt="Dr. Krishan Singh"  className="hero-image"/>
          </div>
          <div className="hero-credential">
            <strong>33+ Years</strong>
            <span>Executive HR, industrial relations, leadership and culture advisory.</span>
          </div>
        </aside>
      </div>
    </header>
  );
}

export default Hero;
