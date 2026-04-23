import { Award, Zap, DollarSign, Camera, ThumbsUp, Users } from 'lucide-react'
import './WhyChooseUs.css'

const reasons = [
  {
    icon: Award,
    title: 'Florida State Certified',
    description: 'Fully licensed and certified in Florida. We meet all state requirements and carry comprehensive insurance.'
  },
  {
    icon: Zap,
    title: 'Fast Response Time',
    description: 'We answer your call or message within minutes. Same-day inspections available for urgent situations.'
  },
  {
    icon: DollarSign,
    title: 'Honest Pricing',
    description: 'No hidden fees, no surprises. Get a clear, detailed quote before we start any work on your home.'
  },
  {
    icon: Camera,
    title: 'Photo/Video Updates',
    description: 'Real-time progress updates with photos and videos. You see exactly what we see throughout the project.'
  },
  {
    icon: ThumbsUp,
    title: 'Highly Rated & Trusted',
    description: '5.0-star rating with 10+ reviews. Our reputation is built on consistently excellent results.'
  },
  {
    icon: Users,
    title: 'Professional Crew',
    description: 'Trained, background-checked professionals who respect your home and clean up completely after each day.'
  }
]

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="section why-choose-section">
      <div className="container">
        <div className="section-header animate-on-scroll">
          <span className="section-label text-gold">Why Choose Us</span>
          <h2 className="section-title">The FSCR Difference</h2>
          <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.7)' }}>
            More than a contractor — we're your partners in protecting your home
          </p>
        </div>

        <div className="reasons-grid">
          {reasons.map((reason, index) => (
            <div key={index} className="reason-card animate-on-scroll" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="reason-icon">
                <reason.icon size={28} strokeWidth={1.5} />
              </div>
              <h3 className="reason-title">{reason.title}</h3>
              <p className="reason-description">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}