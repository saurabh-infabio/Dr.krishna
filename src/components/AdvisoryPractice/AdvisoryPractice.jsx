import { ArrowRight, BriefcaseBusiness, Factory, Goal } from 'lucide-react';
import './AdvisoryPractice.css';

const practices = [
  {
    icon: Goal,
    title: 'Executive Coaching & Leadership Advisory',
    description: 'Confidential coaching and advisory for senior leaders navigating growth, transition, complexity, and the human side of business performance.',
    tags: ['CEOs', 'CXOs', 'HR Leaders', 'Leadership Teams'],
  },
  {
    icon: Factory,
    title: 'Industrial Relations & Workforce Strategy',
    description: 'Strategic guidance for industrial harmony, workforce alignment, employee relations, and resilient operating environments.',
    tags: ['Manufacturing', 'Industrial Businesses', 'Boards', 'Business Owners'],
  },
  {
    icon: BriefcaseBusiness,
    title: 'Strategic HR & Organization Advisory',
    description: 'Future-ready people strategy, culture transformation, organizational design, and leadership systems that support sustainable growth.',
    tags: ['CHROs', 'Founders', 'Growth Organizations', 'Family-Owned Businesses'],
  },
];

function AdvisoryPractice() {
  return (
    <section className="advisory section-padding" id="advisory-practice" aria-labelledby="advisory-title">
      <div className="section-shell">
        <div className="advisory-header reveal">
          <span className="eyebrow">Advisory Practice</span>
          <h2 id="advisory-title" className="section-heading">Focused Advisory for the People Challenges That Shape Business Outcomes.</h2>
        </div>
        <div className="advisory-grid">
          {practices.map((practice) => {
            const Icon = practice.icon;
            return (
              <article className="advisory-card hover-lift reveal" key={practice.title}>
                <span className="advisory-icon" aria-hidden="true">
                  <Icon size={25} />
                </span>
                <h3>{practice.title}</h3>
                <p>{practice.description}</p>
                <div className="tag-list" aria-label={`For ${practice.title}`}>
                  {practice.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <a className="underline-link" href="#contact">
                  Read More
                  <ArrowRight size={16} />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default AdvisoryPractice;
