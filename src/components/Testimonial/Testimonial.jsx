import { Star } from 'lucide-react';
import './Testimonial.css';

function Testimonial() {
  return (
    <section className="testimonial section-padding" aria-labelledby="testimonial-title">
      <div className="section-shell testimonial-shell reveal">
        <span className="eyebrow">Client Perspective</span>
        <article className="testimonial-card">
          <div className="quote-mark" aria-hidden="true">"</div>
          <div className="stars" aria-label="Five star testimonial">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} size={18} fill="currentColor" />
            ))}
          </div>
          <h2 id="testimonial-title">
            Dr. Krishan Singh brings rare clarity to complex people and business challenges.
          </h2>
          <p>
            His counsel helped our leadership team strengthen trust, align decisions, and move forward with greater confidence.
          </p>
          <footer>
            <strong>Client Name Placeholder</strong>
            <span>Chief Executive Officer</span>
          </footer>
        </article>
      </div>
    </section>
  );
}

export default Testimonial;
