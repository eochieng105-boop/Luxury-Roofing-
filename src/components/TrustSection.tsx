import { Star, Quote } from 'lucide-react'
import './TrustSection.css'

const trustPhrases = [
  'Quick response & next-day repair',
  'Professional and honest',
  'Clear communication with photos/videos',
  'Reliable and high-quality work'
]

export default function TrustSection() {
  return (
    <section className="trust-section">
      <div className="container">
        <div className="trust-card animate-on-scroll">
          <div className="trust-rating">
            <div className="stars">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={24} fill="#C9A962" stroke="#C9A962" />
              ))}
            </div>
            <span className="rating-number">5.0</span>
            <span className="rating-count">from 10 reviews</span>
          </div>

          <div className="trust-divider" />

          <div className="trust-phrases">
            {trustPhrases.map((phrase, index) => (
              <div key={index} className="trust-phrase">
                <Quote size={14} className="phrase-icon" />
                <span>{phrase}</span>
              </div>
            ))}
          </div>

          <div className="trust-badge">
            <svg viewBox="0 0 60 60" className="badge-icon">
              <circle cx="30" cy="30" r="28" fill="none" stroke="#C9A962" strokeWidth="2"/>
              <path d="M30 10 L35 22 L48 22 L38 30 L42 42 L30 35 L18 42 L22 30 L12 22 L25 22 Z" fill="#C9A962"/>
            </svg>
            <div className="badge-text">
              <span className="badge-label">Trusted by</span>
              <span className="badge-count">500+ Homeowners</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}