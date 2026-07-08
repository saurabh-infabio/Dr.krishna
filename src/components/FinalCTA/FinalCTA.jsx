import { CalendarCheck } from 'lucide-react';
import './FinalCTA.css';

function FinalCTA() {
  return (
    <section className="final-cta" id="contact" aria-labelledby="final-cta-title">
      <div className="section-shell final-cta-inner reveal">
        <span className="eyebrow">Strategic Consultation</span>
        <h2 id="final-cta-title">Leadership Decisions Shape Business Futures.</h2>
        <p>
          Begin a focused conversation on the people, culture, leadership, and industrial relations priorities that matter most to your organization.
        </p>
        <a className="button button-primary" href="mailto:contact@example.com">
          <CalendarCheck size={18} />
          Schedule a Strategic Consultation
        </a>
      </div>
    </section>
  );
}

export default FinalCTA;
