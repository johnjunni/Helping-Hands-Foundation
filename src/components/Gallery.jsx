import { useState } from 'react';
import './Gallery.css';

const galleryItems = [
  {
    id: 1,
    category: 'Health',
    title: 'Free Medical Camp',
    date: 'March 2026',
    img: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80',
  },
  {
    id: 2,
    category: 'Education',
    title: 'School Supplies Distribution',
    date: 'February 2026',
    img: 'https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=800&q=80',
  },
  {
    id: 3,
    category: 'Women Empowerment',
    title: 'Skills Training Workshop',
    date: 'January 2026',
    img: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&q=80',
  },
  {
    id: 4,
    category: 'Community Welfare',
    title: 'Food Drive Program',
    date: 'December 2025',
    img: 'https://images.unsplash.com/photo-1593113630400-ea4288922497?w=800&q=80',
  },
  {
    id: 5,
    category: 'Child Protection',
    title: 'Children Awareness Day',
    date: 'November 2025',
    img: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=80',
  },
  {
    id: 6,
    category: 'Disabled Support',
    title: 'Inclusion Event',
    date: 'October 2025',
    img: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=800&q=80',
  },
  {
    id: 7,
    category: 'Health',
    title: 'Health Awareness Session',
    date: 'September 2025',
    img: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&q=80',
  },
//   {
//     id: 8,
//     category: 'Education',
//     title: 'Scholarship Ceremony',
//     date: 'August 2025',
//     img: 'https://images.unsplash.com/photo-1523055654058-8df90110c9f1?w=800&q=80',
//   },
  {
    id: 9,
    category: 'Community Welfare',
    title: 'Community Clean-Up Drive',
    date: 'July 2025',
    img: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&q=80',
  },
];

const categories = [
  'All',
  'Health',
  'Education',
  'Child Protection',
  'Women Empowerment',
  'Disabled Support',
  'Community Welfare',
];

export default function Gallery() {
  const [active, setActive] = useState('All');
  const [lightbox, setLightbox] = useState(null);

  const filtered =
    active === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === active);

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
          {categories.map((c) => (
            <button
              key={c}
              className={`filter-btn ${active === c ? 'active' : ''}`}
              onClick={() => setActive(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Grid */}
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

        {filtered.length === 0 && (
          <p className="gallery-empty">No images in this category yet.</p>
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