import { useState, useEffect } from 'react'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import './Testimonials.css'

const testimonials = [
  {
    quote: "They fixed my leak the next day. Incredibly fast response! The team was professional and kept me informed every step of the way.",
    author: "Maria Garcia",
    location: "Tampa, FL",
    rating: 5
  },
  {
    quote: "Professional from start to finish. The crew was respectful, cleaned up perfectly each day, and the new roof looks amazing.",
    author: "James Thompson",
    location: "Orlando, FL",
    rating: 5
  },
  {
    quote: "They found the problem when two other companies couldn't. Honest and thorough — they explained everything with photos.",
    author: "Sandra Rodriguez",
    location: "Jacksonville, FL",
    rating: 5
  },
  {
    quote: "Highly recommend to anyone looking for quality work. Premium craftsmanship and they stood behind every detail.",
    author: "Robert Kim",
    location: "Miami, FL",
    rating: 5
  }
]

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isPaused])

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section id="testimonials" className="section testimonials-section">
      <div className="container">
        <div className="section-header animate-on-scroll">
          <span className="section-label">Testimonials</span>
          <h2 className="section-title">What Homeowners Say</h2>
          <p className="section-subtitle">
            Real reviews from real Florida homeowners
          </p>
        </div>

        <div
          className="testimonials-carousel animate-on-scroll"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <button className="carousel-btn prev" onClick={prevSlide} aria-label="Previous">
            <ChevronLeft size={24} />
          </button>

          <div className="testimonial-card">
            <div className="quote-icon">
              <Quote size={32} />
            </div>
            <div className="stars">
              {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                <Star key={i} size={20} fill="#C9A962" stroke="#C9A962" />
              ))}
            </div>
            <p className="testimonial-quote">
              "{testimonials[currentIndex].quote}"
            </p>
            <div className="testimonial-author">
              <span className="author-name">{testimonials[currentIndex].author}</span>
              <span className="author-location">{testimonials[currentIndex].location}</span>
            </div>
          </div>

          <button className="carousel-btn next" onClick={nextSlide} aria-label="Next">
            <ChevronRight size={24} />
          </button>
        </div>

        <div className="carousel-dots">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`carousel-dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}