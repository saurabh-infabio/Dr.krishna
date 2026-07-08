import { ArrowRight } from 'lucide-react';
import './ThoughtLeadership.css';

const articles = [
  {
    title: 'Leadership',
    description: 'Perspectives on executive judgement, leadership maturity, and the decisions that shape organizational trust.',
  },
  {
    title: 'Industrial Relations',
    description: 'Insights on workforce relationships, industrial harmony, and the leadership discipline required in complex environments.',
  },
  {
    title: 'Future of Work',
    description: 'Thinking on people strategy, culture, capability, and the future-ready organization.',
  },
];

function ThoughtLeadership() {
  return (
    <section className="thought section-padding" id="insights" aria-labelledby="thought-title">
      <div className="section-shell">
        <div className="thought-header reveal">
          <span className="eyebrow">Thought Leadership</span>
          <h2 id="thought-title" className="section-heading">Ideas for Leaders Building Organizations That Endure.</h2>
        </div>
        <div className="thought-grid">
          {articles.map((article) => (
            <article className="thought-card hover-lift reveal" key={article.title}>
              <div className="article-placeholder" aria-hidden="true">
                <span>{article.title}</span>
              </div>
              <div className="thought-card-content">
                <h3>{article.title}</h3>
                <p>{article.description}</p>
                <a className="underline-link" href="#insights">
                  Explore Insights
                  <ArrowRight size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ThoughtLeadership;
