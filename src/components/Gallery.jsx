import { useState, useMemo } from 'react';
import { categories, formatTitle, detectCategory } from '../data/galleryConfig';
import './Gallery.css';

// ✅ Automatically saari images read karega public/images/gallery/ folder se
const imageModules = import.meta.glob(
  '/public/images/gallery/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true }
);

// Har image ka data automatically banayenge
const autoGalleryItems = Object.keys(imageModules)
  .map((path, index) => {
    const fileName = path.split('/').pop().replace(/\.[^/.]+$/, '');

    return {
      id: index + 1,
      category: detectCategory(fileName),
      title: formatTitle(fileName),
      date: 'Recent',
      img: path.replace('/public', ''),
    };
  })
  // Latest images pehle dikhein (reverse order)
  .reverse();

export default function Gallery() {
  const [active, setActive] = useState('All');
  const [lightbox, setLightbox] = useState(null);

  const filtered = useMemo(() => {
    return active === 'All'
      ? autoGalleryItems
      : autoGalleryItems.filter((item) => item.category === active);
  }, [active]);

  const closeLightbox = () => setLightbox(null);

  return (
    <section className="gallery" id="gallery">
      <div className="container">
        <p className="section-tag center">Our Memories</p>
        <h2 className="section-title center">Gallery</h2>
        <p className="section-intro center">
          Moments that matter — capturing our events, programs, and the lives we touch.
        </p>

        {/* Filter Buttons */}
        <div className="gallery-filters">
          {categories.map((c) => {
            const count =
              c === 'All'
                ? autoGalleryItems.length
                : autoGalleryItems.filter((i) => i.category === c).length;

            return (
              <button
                key={c}
                className={`filter-btn ${active === c ? 'active' : ''}`}
                onClick={() => setActive(c)}
              >
                {c} ({count})
              </button>
            );
          })}
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="gallery-grid">
            {filtered.map((item) => (
              <div
                className="gallery-item"
                key={item.id}
                onClick={() => setLightbox(item)}
              >
                <img src={item.img} alt={item.title} loading="lazy" />
                <div className="gallery-overlay">
                  <span className="gallery-cat">{item.category}</span>
                  <h4>{item.title}</h4>
                  <p>{item.date}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="gallery-empty-box">
            <p>📸 No images in this category yet.</p>
            <p className="gallery-empty-hint">
              Add photos to <code>public/images/gallery/</code> folder
            </p>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className="lightbox" onClick={closeLightbox}>
          <button className="lightbox-close" onClick={closeLightbox}>✕</button>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img src={lightbox.img} alt={lightbox.title} />
            <div className="lightbox-info">
              <span className="gallery-cat">{lightbox.category}</span>
              <h3>{lightbox.title}</h3>
              <p>{lightbox.date}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}