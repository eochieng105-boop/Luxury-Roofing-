import { useState } from 'react'
import { Phone, Menu, X } from 'lucide-react'
import './Header.css'

interface HeaderProps {
  isScrolled: boolean
}

export default function Header({ isScrolled }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMobileMenuOpen(false)
    }
  }

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        <div className="logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <svg className="logo-icon" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 4L4 14v12l16 10 16-10V14L20 4z" stroke="currentColor" strokeWidth="2" fill="none"/>
            <path d="M20 4v26M4 14l16 10 16-10" stroke="currentColor" strokeWidth="2"/>
            <circle cx="20" cy="20" r="6" fill="currentColor"/>
          </svg>
          <div className="logo-text">
            <span className="logo-name">Florida State Certified</span>
            <span className="logo-tagline">Roofing</span>
          </div>
        </div>

        <nav className={`nav ${isMobileMenuOpen ? 'open' : ''}`}>
          <button className="nav-link" onClick={() => scrollToSection('services')}>Services</button>
          <button className="nav-link" onClick={() => scrollToSection('why-choose-us')}>Why Us</button>
          <button className="nav-link" onClick={() => scrollToSection('gallery')}>Gallery</button>
          <button className="nav-link" onClick={() => scrollToSection('testimonials')}>Reviews</button>
          <button className="nav-link" onClick={() => scrollToSection('contact')}>Contact</button>
        </nav>

        <div className="header-cta">
          <a href="tel:+18637771027" className="btn btn-primary btn-sm">  
            <Phone size={18} />
            <span>Call Now</span>
          </a>
        </div>

        <button
          className="mobile-menu-btn"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="mobile-menu">
          <button className="mobile-nav-link" onClick={() => scrollToSection('services')}>Services</button>
          <button className="mobile-nav-link" onClick={() => scrollToSection('why-choose-us')}>Why Us</button>
          <button className="mobile-nav-link" onClick={() => scrollToSection('gallery')}>Gallery</button>
          <button className="mobile-nav-link" onClick={() => scrollToSection('testimonials')}>Reviews</button>
          <button className="mobile-nav-link" onClick={() => scrollToSection('contact')}>Contact</button>
          <a href="tel:+18637771027" className="btn btn-primary mobile-cta">  
            <Phone size={18} />
            <span>Call Now</span>
          </a>
        </div>
      )}
    </header>
  )
}