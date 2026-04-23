import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Linkedin } from 'lucide-react'
import './Footer.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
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
            <p className="footer-tagline">
              Protecting Florida homes with integrity, precision, and premium craftsmanship since 2009.
            </p>
            <div className="social-links">
              <a href="#" className="social-link" aria-label="Facebook"><Facebook size={20} /></a>
              <a href="#" className="social-link" aria-label="Instagram"><Instagram size={20} /></a>
              <a href="#" className="social-link" aria-label="LinkedIn"><Linkedin size={20} /></a>
            </div>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Services</h4>
            <ul className="footer-links">
              <li>Roof Repair</li>
              <li>Roof Installation</li>
              <li>Storm Damage Repair</li>
              <li>Roof Inspections</li>
              <li>Gutter Services</li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Service Areas</h4>
            <ul className="footer-links">
              <li>Tampa Bay</li>
              <li>Orlando</li>
              <li>Jacksonville</li>
              <li>Miami</li>
              <li>Fort Lauderdale</li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Contact Us</h4>
            <div className="contact-items">
              <div className="contact-item">
                <Phone size={16} />
                <span>(863) 777-1027</span>
              </div>
              <div className="contact-item">
                <Mail size={16} />
                <span>info@fscrroofing.com</span>
              </div>
              <div className="contact-item">
                <MapPin size={16} />
                <span>1234 Roofing Way<br />Tampa, FL 33601</span>
              </div>
              <div className="contact-item">
                <Clock size={16} />
                <span>Mon-Fri: 7am - 6pm<br />Sat: 8am - 2pm</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-badges">
          <div className="badge-item">
            <svg viewBox="0 0 40 40" className="badge-icon-small">
              <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M20 8 L23 16 L32 16 L25 21 L28 30 L20 25 L12 30 L15 21 L8 16 L17 16 Z" fill="currentColor"/>
            </svg>
            <span>Florida State Certified</span>
          </div>
          <div className="badge-item">
            <svg viewBox="0 0 40 40" className="badge-icon-small">
              <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M12 20 L18 26 L28 14" stroke="currentColor" strokeWidth="2" fill="none"/>
            </svg>
            <span>Fully Insured</span>
          </div>
          <div className="badge-item">
            <span className="rating-badge">5.0 ★★★★★</span>
            <span>Google Reviews</span>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">
            © {currentYear} Florida State Certified Roofing. All rights reserved.
          </p>
          <div className="legal-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  )
}