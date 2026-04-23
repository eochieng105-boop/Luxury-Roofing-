import { Star, Phone } from 'lucide-react'
import './Hero.css'

export default function Hero() {
  const scrollToServices = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero">
      <div className="hero-bg">
        <img
          src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1920&q=80"
          alt="Luxury home with premium roof"
          className="hero-image"
        />
        <div className="hero-overlay" />
      </div>

      <div className="hero-content">
        <div className="hero-badge animate-on-scroll">
          <span className="badge-star">★</span>
          <span>Florida State Certified</span>
        </div>

        <h1 className="hero-title animate-on-scroll">
          Florida's Trusted Roofing Experts –
          <span className="text-gold"> Built on Integrity & Precision</span>
        </h1>

        <p className="hero-subtitle animate-on-scroll">
          Fast response. Honest pricing. Certified expertise.
          <br />
          Your home deserves nothing less.
        </p>

        <div className="hero-cta animate-on-scroll">
          <button className="btn btn-primary" onClick={scrollToServices}>
            Get Free Roof Inspection
          </button>
          <a href="tel:+18637771027" className="btn btn-outline">  
            <Phone size={20} />
            Call Now
          </a>
        </div>

        <div className="hero-stats animate-on-scroll">
          <div className="stat">
            <span className="stat-number">5.0</span>
            <span className="stat-label">Google Rating</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-number">500+</span>
            <span className="stat-label">Projects Completed</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-number">15+</span>
            <span className="stat-label">Years Experience</span>
          </div>
        </div>
      </div>

      <div className="hero-scroll">
        <div className="scroll-indicator">
          <span>Scroll</span>
          <div className="scroll-arrow" />
        </div>
      </div>
    </section>
  )
}