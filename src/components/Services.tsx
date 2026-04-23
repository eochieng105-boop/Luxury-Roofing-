import { Shield, Wrench, CloudRain, Search, Droplets } from 'lucide-react'
import './Services.css'

const services = [
  {
    icon: Wrench,
    title: 'Roof Repair',
    description: 'Expert leak detection and damage repair to protect your home from the elements.',
    features: ['Leak detection & repair', 'Shingle replacement', 'Flashing restoration']
  },
  {
    icon: Shield,
    title: 'Roof Installation',
    description: 'Complete roof installation with premium materials and craftsmanship.',
    features: ['New construction', 'Metal & tile roofs', 'Complete re-roofing']
  },
  {
    icon: CloudRain,
    title: 'Storm Damage',
    description: 'Rapid response and expert restoration for storm and wind damage.',
    features: ['Emergency tarping', 'Insurance claims', 'Wind damage repair']
  },
  {
    icon: Search,
    title: 'Roof Inspections',
    description: 'Comprehensive inspections with detailed photo documentation.',
    features: ['Thorough assessment', 'Photo documentation', 'Detailed report']
  },
  {
    icon: Droplets,
    title: 'Gutter Services',
    description: 'Seamless gutter installation and professional repair services.',
    features: ['Seamless gutters', 'Gutter guards', 'Maintenance & repair']
  }
]

export default function Services() {
  return (
    <section id="services" className="section services-section bg-alt">
      <div className="container">
        <div className="section-header animate-on-scroll">
          <span className="section-label">What We Do</span>
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            Complete roofing solutions backed by years of expertise and a commitment to quality
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card animate-on-scroll" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="service-icon">
                <service.icon size={32} strokeWidth={1.5} />
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature, i) => (
                  <li key={i}>
                    <span className="feature-check">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}