import { Building2, Crown, Factory, Gem, Network, Users } from 'lucide-react';
import './WhoWorksWith.css';

const audiences = [
  'CEOs',
  'Managing Directors',
  'Founders',
  'Business Owners',
  'CHROs',
  'HR Leaders',
  'Boards',
  'Leadership Teams',
  'Manufacturing Enterprises',
  'Industrial Businesses',
  'Family-Owned Businesses',
  'Growth Organizations',
];

const icons = [Crown, Building2, Gem, Network, Factory, Users];

function WhoWorksWith() {
  return (
    <section className="works-with section-padding" aria-labelledby="works-with-title">
      <div className="section-shell">
        <div className="works-with-header reveal">
          <span className="eyebrow">Who He Works With</span>
          <h2 id="works-with-title" className="section-heading">Advisory for Leaders Responsible for Performance, People, and the Future.</h2>
        </div>
        <div className="works-with-grid">
          {audiences.map((audience, index) => {
            const Icon = icons[index % icons.length];
            return (
              <article className="works-card hover-lift reveal" key={audience}>
                <Icon size={20} />
                <h3>{audience}</h3>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhoWorksWith;
