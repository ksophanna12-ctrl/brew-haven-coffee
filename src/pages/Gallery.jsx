import { useEffect, useState } from 'react'
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import galleryData from '../data/galleryData'

const CATEGORIES = ['All', 'Coffee', 'Food', 'Interior', 'Team']

function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedIndex, setSelectedIndex] = useState(null)

  const filteredImages = galleryData.filter(
    (item) => activeCategory === 'All' || item.category === activeCategory
  )

  const openModal = (index) => setSelectedIndex(index)
  const closeModal = () => setSelectedIndex(null)

  const showPrev = () => {
    setSelectedIndex((prev) =>
      prev === 0 ? filteredImages.length - 1 : prev - 1
    )
  }

  const showNext = () => {
    setSelectedIndex((prev) =>
      prev === filteredImages.length - 1 ? 0 : prev + 1
    )
  }

  useEffect(() => {
    setSelectedIndex(null)
  }, [activeCategory])

  useEffect(() => {
    if (selectedIndex === null) return undefined

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeModal()
      if (e.key === 'ArrowLeft') showPrev()
      if (e.key === 'ArrowRight') showNext()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedIndex, filteredImages.length])

  const selectedImage =
    selectedIndex !== null ? filteredImages[selectedIndex] : null

  return (
    <div className="gallery-page">
      {/* ---------- Hero / Banner ---------- */}
      <section className="gallery-hero">
        <div className="gallery-hero-overlay" />
        <div className="gallery-hero-content">
          <span className="about-breadcrumb">Home / Gallery</span>
          <h1>Our Gallery</h1>
          <p>A glimpse into the coffee, the space, and the people behind it.</p>
        </div>
      </section>

      {/* ---------- Gallery Body ---------- */}
      <section className="gallery-body">
        <div className="section-container">
          <div className="gallery-categories">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className={`menu-category-btn ${
                  activeCategory === category ? 'active' : ''
                }`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="gallery-grid">
            {filteredImages.map((item, index) => (
              <button
                type="button"
                key={item.id}
                className="gallery-item"
                onClick={() => openModal(index)}
              >
                <img src={item.image} alt={item.title} loading="lazy" />
                <div className="gallery-item-overlay">
                  <span className="gallery-item-category">
                    {item.category}
                  </span>
                  <span className="gallery-item-title">{item.title}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Lightbox Modal ---------- */}
      {selectedImage && (
        <div className="gallery-modal" onClick={closeModal}>
          <button
            type="button"
            className="gallery-modal-close"
            onClick={closeModal}
            aria-label="Close"
          >
            <FiX />
          </button>

          <button
            type="button"
            className="gallery-modal-nav gallery-modal-prev"
            onClick={(e) => {
              e.stopPropagation()
              showPrev()
            }}
            aria-label="Previous image"
          >
            <FiChevronLeft />
          </button>

          <div
            className="gallery-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <img src={selectedImage.image} alt={selectedImage.title} />
            <div className="gallery-modal-caption">
              <span className="gallery-item-category">
                {selectedImage.category}
              </span>
              <h3>{selectedImage.title}</h3>
            </div>
          </div>

          <button
            type="button"
            className="gallery-modal-nav gallery-modal-next"
            onClick={(e) => {
              e.stopPropagation()
              showNext()
            }}
            aria-label="Next image"
          >
            <FiChevronRight />
          </button>
        </div>
      )}
    </div>
  )
}

export default Gallery
