import { BadgeCheck, Handshake, Landmark, UsersRound } from 'lucide-react';
import './Credibility.css';

const items = [
  {
    icon: BadgeCheck,
    text: '33+ Years of Executive HR & Business Leadership',
  },
  {
    icon: UsersRound,
    text: 'Executive Coach for Business & HR Leaders',
  },
  {
    icon: Handshake,
    text: 'Industrial Relations Strategist',
  },
  {
    icon: Landmark,
    text: 'Trusted Advisor on Leadership, Culture & Organizational Transformation',
  },
];

function Credibility() {
  return (
    <section className="credibility section-padding" aria-labelledby="credibility-title">
      <div className="section-shell">
        <h2 id="credibility-title" className="sr-only">Credibility</h2>
        <div className="credibility-grid">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <article className="credibility-card hover-lift reveal" key={item.text}>
                <span className="credibility-icon" aria-hidden="true">
                  <Icon size={24} />
                </span>
                <h3>{item.text}</h3>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Credibility;
