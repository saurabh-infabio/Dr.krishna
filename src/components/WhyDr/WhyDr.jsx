import { CheckCircle2 } from 'lucide-react';
import './WhyDr.css';
import whyimgkrishna from '../../assets/heroKrishnaImg.png';

const points = [
  'Deep executive experience across business, HR, leadership, and industrial relations.',
  'A practical advisory style grounded in business realities and human behavior.',
  'Ability to translate complex people challenges into clear leadership action.',
  'Trusted guidance for organizations where performance, culture, and relationships matter.',
];

function WhyDr() {
  return (
    <section className="why section-padding" aria-labelledby="why-title">
      <div className="section-shell why-grid">
        <div className="why-content reveal fade-right">
          <span className="eyebrow">Why Dr. Krishan Singh</span>
          <h2 id="why-title" className="section-heading">Because the Most Difficult Business Problems Are Often Leadership Problems.</h2>
          <p className="section-copy">
            Dr. Krishan Singh brings the perspective of a seasoned executive, the discipline of a strategist, and the judgement of an advisor who understands that organizational outcomes are built through people.
          </p>
          <ul className="why-list">
            {points.map((point) => (
              <li key={point}>
                <CheckCircle2 size={20} />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="why-photo-wrap reveal fade-left">
          <div className="photo-placeholder">
            <img src={whyimgkrishna} alt="Dr. Krishan Singh" className="why-photo" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyDr;
