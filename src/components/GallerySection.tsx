import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { GALLERY_ITEMS, GalleryItem } from '../data/restaurantData';
import { FoodImage } from './FoodImage';
import '../styles/gallery.css';

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedItem: GalleryItem | null =
    selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  const handleClose = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
    );
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, handleClose, handlePrev, handleNext]);

  return (
    <section
      id="galeri"
      className="section gallery"
    >
      <div className="page-container">
        <div className="gallery__header">
          <div className="gallery__heading">
            <p className="section-eyebrow">
              Galeri Serasa
            </p>
            <h2 className="section-title">
              Suasana Ruang &amp; Ragam Hidangan
            </h2>
            <p className="section-lead gallery__lead">
              Sekilas potret hidangan hangat, minuman segar, dan kenyamanan ruang makan kami.
              Klik foto mana saja untuk melihat tampilan lebih besar.
            </p>
          </div>
        </div>

        {/* Asymmetric Editorial Gallery Grid */}
        <div className="gallery__grid">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`gallery-item ${item.featured ? 'gallery-item--featured' : ''}`}
              aria-label={`Perbesar foto ${item.title}`}
            >
              <FoodImage
                src={item.image}
                alt={`${item.title} — ${item.caption}`}
                fallbackLabel={item.title}
                className="gallery-item__image"
              />

              <div
                aria-hidden="true"
                className="gallery-item__overlay"
              />

              <div className="gallery-item__zoom">
                <Maximize2 className="gallery-item__zoom-icon" />
              </div>

              <div className="gallery-item__caption">
                <span className="gallery-item__category">
                  {item.category}
                </span>
                <p className="gallery-item__title">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && selectedIndex !== null && (
          <motion.div
            key="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={`Pratinjau foto ${selectedItem.title}`}
            onClick={handleClose}
            className="lightbox"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="lightbox__dialog"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={handleClose}
                aria-label="Tutup galeri foto"
                className="lightbox__close"
              >
                <X className="lightbox__icon" />
              </button>

              {/* Image Viewport */}
              <div className="lightbox__viewport">
                <FoodImage
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  fallbackLabel={selectedItem.title}
                  className="lightbox__image"
                />

                {/* Prev / Next Navigation */}
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Foto sebelumnya"
                  className="lightbox__nav lightbox__nav--prev"
                >
                  <ChevronLeft className="lightbox__icon" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Foto berikutnya"
                  className="lightbox__nav lightbox__nav--next"
                >
                  <ChevronRight className="lightbox__icon" />
                </button>
              </div>

              {/* Caption Bar */}
              <div className="lightbox__info">
                <div>
                  <p className="lightbox__category">
                    {selectedItem.category}
                  </p>
                  <h3 className="lightbox__title">
                    {selectedItem.title}
                  </h3>
                  <p className="lightbox__caption">{selectedItem.caption}</p>
                </div>
                <span className="lightbox__counter">
                  {selectedIndex + 1} / {GALLERY_ITEMS.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
