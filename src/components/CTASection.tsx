import { Phone } from 'lucide-react'
import './CTASection.css'

export default function CTASection() {
  return (
    <section id="contact" className="section cta-section">
      <div className="cta-bg-pattern" />
      <div className="container">
        <div className="cta-content animate-on-scroll">
          <h2 className="cta-title">
            Don't Wait Until It Gets Worse
          </h2>
          <p className="cta-subtitle">
            Leaks don't fix themselves. Storm damage gets worse with time.
            <br />
            Protect your home and your family — schedule your free inspection today.
          </p>

          <div className="cta-actions">
            <button className="btn btn-primary btn-lg">
              Schedule Free Inspection
            </button>
            <a href="tel:+18637771027" className="cta-phone">  
              <Phone size={24} />
              <span>(863) 777-1027</span>
            </a>
          </div>

          <div className="cta-features">
            <div className="cta-feature">
              <span className="feature-check">✓</span>
              <span>No obligation, free inspection</span>
            </div>
            <div className="cta-feature">
              <span className="feature-check">✓</span>
              <span>Same-day response guaranteed</span>
            </div>
            <div className="cta-feature">
              <span className="feature-check">✓</span>
              <span>Honest, no-pressure quote</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}