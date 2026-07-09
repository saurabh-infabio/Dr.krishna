import { ArrowRight } from 'lucide-react';
import './About.css';
import aboutimgkrishna from '../../assets/aboutKrishna.png';

function About() {
  return (
    <section className="about section-padding" id="about" aria-labelledby="about-title">
      <div className="section-shell about-grid">
        <div className="about-photo-wrap reveal fade-right">
          <div className="photo-placeholder">
            <img src={aboutimgkrishna} alt="Dr. Krishan Singh" className="about-photo" />
          </div>
        </div>
        <div className="about-content reveal fade-left">
          <span className="eyebrow">About Dr. Krishan Singh</span>
          <h2 id="about-title" className="section-heading">Experience You Can Measure in Years. Wisdom You Can Measure in Outcomes.</h2>
          <div className="about-copy">
            <p>
              For over thirty-three years, Dr. Krishan Singh has worked at the intersection of business strategy, people leadership, industrial relations, and organizational transformation.
            </p>
            <p>
              His work has been shaped by complex business environments, leadership transitions, workforce challenges, cultural evolution, and the practical realities of building organizations that perform with discipline and humanity.
            </p>
            <p>
              Today, he advises leaders and organizations that understand a simple truth: lasting performance is not created by systems alone. It is created by leaders who build trust, make thoughtful decisions, and align people with the future of the business.
            </p>
          </div>
          <a className="button button-primary" href="#contact">
            Schedule a Strategic Consultation
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;
