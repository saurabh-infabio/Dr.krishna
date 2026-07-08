import { ArrowUpRight } from 'lucide-react';
import './BrandPhilosophy.css';

const principles = [
  'Growth demands stronger leadership.',
  'Transformation demands organizational trust.',
  'Industrial stability demands meaningful relationships.',
  'Culture demands intentional leadership.',
];

function BrandPhilosophy() {
  return (
    <section className="brand-philosophy section-padding" aria-labelledby="brand-philosophy-title">
      <div className="section-shell">
        <div className="brand-quote reveal">
          <span className="eyebrow">Brand Philosophy</span>
          <h2 id="brand-philosophy-title">
            Organizations Don't Grow Because They Hire More People.
            <span>They Grow Because They Build Better Leadership.</span>
          </h2>
        </div>
        <div className="philosophy-grid">
          {principles.map((principle) => (
            <article className="philosophy-card hover-lift reveal" key={principle}>
              <ArrowUpRight size={20} />
              <h3>{principle}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BrandPhilosophy;
