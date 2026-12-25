// GalleryGrid.jsx — responsive image grid with captions and a simple
// accessible lightbox (dialog with close button, Escape key support).

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Icon from './Icon';

export default function GalleryGrid({ images }) {
  const [activeIndex, setActiveIndex] = useState(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const step = useCallback(
    (dir) => {
      setActiveIndex((i) => (i === null ? null : (i + dir + images.length) % images.length));
    },
    [images.length]
  );

  // Escape to close + arrow keys to navigate while the lightbox is open
  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [activeIndex === null, close, step]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setActiveIndex(i)}
            className="group relative block overflow-hidden rounded-2xl shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl focus-visible:ring-4"
            aria-label={`Open photo: ${img.caption || img.alt}`}
          >
            <div className="relative aspect-[4/3] w-full">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                priority={i === 0}
                loading={i === 0 ? 'eager' : 'lazy'}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
              />
              <p className="absolute bottom-3.5 left-4 right-4 text-left text-sm font-bold text-white">
                {img.caption}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox dialog */}
      {activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Photo viewer — ${images[activeIndex].caption || images[activeIndex].alt}`}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-navy-950/90 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <div
            className="relative w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-navy-900">
              <Image
                src={images[activeIndex].src}
                alt={images[activeIndex].alt}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain"
                priority
              />
            </div>
            <p className="mt-3 text-center text-sm font-semibold text-white">
              {images[activeIndex].caption}{' '}
              <span className="text-navy-300">({activeIndex + 1}/{images.length})</span>
            </p>

            <button
              type="button"
              onClick={close}
              aria-label="Close photo viewer"
              className="absolute -top-3 -right-3 flex h-10 w-10 items-center justify-center rounded-full bg-gold-500 text-navy-950 shadow-lg transition-transform hover:scale-110"
            >
              <Icon name="close" className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 rotate-180 items-center justify-center rounded-full bg-navy-950/60 text-white backdrop-blur transition-colors hover:bg-teal-500 hover:text-navy-950"
            >
              <Icon name="arrowRight" className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-navy-950/60 text-white backdrop-blur transition-colors hover:bg-teal-500 hover:text-navy-950"
            >
              <Icon name="arrowRight" className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
