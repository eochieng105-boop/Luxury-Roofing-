import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import './Gallery.css'

const galleryItems = [
  {
    before: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    after: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80',
    title: 'Orlando Estate Re-Roof',
    location: 'Orlando, FL'
  },
  {
    before: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80',
    after: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80',
    title: 'Tampa Mediterranean Home',
    location: 'Tampa, FL'
  },
  {
    before: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=80',
    after: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80',
    title: 'Jacksonville Modern Residence',
    location: 'Jacksonville, FL'
  },
  {
    before: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=600&q=80',
    after: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=600&q=80',
    title: 'Miami Luxury Condo',
    location: 'Miami, FL'
  }
]

export default function Gallery() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % galleryItems.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + galleryItems.length) % galleryItems.length)
  }

  return (
    <section id="gallery" className="section gallery-section">
      <div className="container">
        <div className="section-header animate-on-scroll">
          <span className="section-label">Our Work</span>
          <h2 className="section-title">Before & After Transformations</h2>
          <p className="section-subtitle">
            See the quality and craftsmanship we bring to every project
          </p>
        </div>

        <div className="gallery-showcase animate-on-scroll">
          <div className="gallery-main">
            <div className="gallery-image-container">
              <div className="image-label before-label">Before</div>
              <img
                src={galleryItems[currentIndex].before}
                alt="Before renovation"
                className="gallery-image"
              />
            </div>
            <div className="gallery-image-container">
              <div className="image-label after-label">After</div>
              <img
                src={galleryItems[currentIndex].after}
                alt="After renovation"
                className="gallery-image"
              />
            </div>
            <div className="gallery-nav">
              <button className="nav-btn" onClick={prevSlide} aria-label="Previous">
                <ChevronLeft size={24} />
              </button>
              <span className="nav-indicator">
                {currentIndex + 1} / {galleryItems.length}
              </span>
              <button className="nav-btn" onClick={nextSlide} aria-label="Next">
                <ChevronRight size={24} />
              </button>
            </div>
          </div>
          <div className="gallery-info">
            <h3 className="gallery-title">{galleryItems[currentIndex].title}</h3>
            <p className="gallery-location">{galleryItems[currentIndex].location}</p>
          </div>
        </div>

        <div className="gallery-dots">
          {galleryItems.map((_, index) => (
            <button
              key={index}
              className={`gallery-dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}