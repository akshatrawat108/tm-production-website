import React, { useState } from 'react';
import { ArrowUpRight, Play, X } from 'lucide-react';
import { clientLogos, featuredVideos } from '../data/siteData';
import VideoCard from '../components/VideoCard';
import PageIntro from '../components/PageIntro';
import './WorkPage.css';

const workPhotos = [
  { src: '/work-photos/1.jpg', title: 'Portrait' },
  { src: '/work-photos/3G0A1667-copy.jpg', title: 'Fashion' },
  { src: '/work-photos/bwf2-copy.jpg', title: 'BWF Championships' },
  { src: '/work-photos/default_1.1.6.jpg', title: 'Production' },
  { src: '/work-photos/DJI_0060.jpg', title: 'Aerial' },
  { src: '/work-photos/DSC00566.jpg', title: 'Studio' },
  { src: '/work-photos/DSC02172.jpg', title: 'Event' },
  { src: '/work-photos/DSC02348.jpg', title: 'Portrait' },
  { src: '/work-photos/DSC02589.jpg', title: 'Fashion' },
  { src: '/work-photos/DSC03635.jpg', title: 'Documentary' },
  { src: '/work-photos/DSC06596-Enhanced-NR.jpg', title: 'Cinematic' },
  { src: '/work-photos/DSC06714.jpg', title: 'Portrait' },
  { src: '/work-photos/DSC07634.jpg', title: 'Event' },
  { src: '/work-photos/DSC07649.jpg', title: 'Event' },
  { src: '/work-photos/DSC08026.jpg', title: 'Fashion' },
  { src: '/work-photos/DSC08042.jpg', title: 'Fashion' },
  { src: '/work-photos/DSC08714.jpg', title: 'Portrait' },
  { src: '/work-photos/DSC08722-copy.jpg', title: 'Portrait' },
  { src: '/work-photos/DSC08861.jpg', title: 'Studio' },
  { src: '/work-photos/DSC09149-Edit.jpg', title: 'Cinematic' },
  { src: '/work-photos/DSC09950.jpg', title: 'Documentary' },
  { src: '/work-photos/ed2.jpg', title: 'Editorial' },
  { src: '/work-photos/fhfhf.jpg', title: 'Campaign' },
  { src: '/work-photos/IMG_5666-copy-2.jpg', title: 'Portrait' },
  { src: '/work-photos/IMG_8463.jpg', title: 'Event' },
  { src: '/work-photos/M_6547.jpg', title: 'Portrait' },
  { src: '/work-photos/Marigold_Tatsam_2025-11.jpg', title: 'Marigold' },
  { src: '/work-photos/s5.jpg', title: 'Campaign' },
  { src: '/work-photos/Sakshi-ad-V4-A4-English.jpg', title: 'Ad Design' },
  { src: '/work-photos/shoe.jpg', title: 'Product' },
  { src: '/work-photos/Still-2026-01-13-210930_1.1.2.jpg', title: 'Still' },
];

export default function WorkPage({ onNavigate }) {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [filter, setFilter] = useState('all');

  const categories = ['all', ...new Set(workPhotos.map(p => p.title))];

  const filteredPhotos = filter === 'all'
    ? workPhotos
    : workPhotos.filter(p => p.title === filter);

  const openLightbox = (index) => {
    setLightboxIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    document.body.style.overflow = '';
  };

  const navigateLightbox = (direction) => {
    setLightboxIndex(prev => {
      const next = prev + direction;
      if (next < 0) return filteredPhotos.length - 1;
      if (next >= filteredPhotos.length) return 0;
      return next;
    });
  };

  return (
    <div className="inner-page">
      <PageIntro
        label="Selected work"
        title={'Stories that<br/><em>stay with you.</em>'}
        copy="A selection of films, campaigns, and visual worlds made with ambitious people and brands."
      />

      {/* Photography Section */}
      <section id="photos" className="photos-section section-pad">
        <div className="section-heading">
          <div>
            <div className="eyebrow">Photography</div>
            <h2>
              Still frames,<br />
              <em>strong stories.</em>
            </h2>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="photo-filters">
          {categories.map(cat => (
            <button
              key={cat}
              className={`photo-filter-pill ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Photo Grid */}
        <div className="photo-masonry">
          {filteredPhotos.map((photo, index) => (
            <div
              className="photo-masonry-item"
              key={photo.src}
              onClick={() => openLightbox(index)}
            >
              <img
                src={photo.src}
                alt={photo.title}
                loading="lazy"
              />
              <div className="photo-masonry-overlay">
                <span className="photo-masonry-tag">{photo.title}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div className="lightbox-backdrop" onClick={closeLightbox}>
          <button
            className="lightbox-close"
            onClick={closeLightbox}
            aria-label="Close lightbox"
          >
            <X size={24} />
          </button>

          <button
            className="lightbox-nav lightbox-prev"
            onClick={(e) => { e.stopPropagation(); navigateLightbox(-1); }}
            aria-label="Previous photo"
          >
            ‹
          </button>

          <img
            className="lightbox-image"
            src={filteredPhotos[lightboxIndex].src}
            alt={filteredPhotos[lightboxIndex].title}
            onClick={(e) => e.stopPropagation()}
          />

          <button
            className="lightbox-nav lightbox-next"
            onClick={(e) => { e.stopPropagation(); navigateLightbox(1); }}
            aria-label="Next photo"
          >
            ›
          </button>

          <div className="lightbox-caption" onClick={(e) => e.stopPropagation()}>
            <span>{filteredPhotos[lightboxIndex].title}</span>
            <span className="lightbox-counter">
              {lightboxIndex + 1} / {filteredPhotos.length}
            </span>
          </div>
        </div>
      )}

      {/* Videos Section */}
      <section id="videos" className="videos-section section-pad">
        <div className="section-heading">
          <div>
            <div className="eyebrow">Film &amp; video</div>
            <h2>
              Stories in<br />
              <em>motion.</em>
            </h2>
          </div>
        </div>
        <div className="work-video-grid">
          {featuredVideos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="page-bottom-cta section-pad">
        <div className="eyebrow">Your turn</div>
        <h2>
          Let's make your<br />
          <em>next best thing.</em>
        </h2>
        <button className="button primary" onClick={() => onNavigate('/contact')}>
          Start a project <ArrowUpRight size={18} />
        </button>
      </section>
    </div>
  );
}
