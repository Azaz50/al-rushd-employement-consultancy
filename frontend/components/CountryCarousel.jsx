// CountryCarousel.jsx — "We provide placement in the following countries"
// carousel of tall image cards with arrows + dots. 450ms transitions,
// autoplay, swipe support — normal speed, not slow.

import { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import Icon from './Icon';

const AUTOPLAY_MS = 4500;

function useVisibleCount() {
  const [visible, setVisible] = useState(4);
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setVisible(w < 640 ? 2 : w < 1024 ? 3 : 4);
    };
    update();
    window.addEventListener('resize', update, { passive: true });
    return () => window.removeEventListener('resize', update);
  }, []);
  return visible;
}

export default function CountryCarousel({ slides }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(null);
  const reducedMotion = useRef(false);
  const visible = useVisibleCount();
  const maxIndex = Math.max(0, slides.length - visible);

  const go = useCallback(
    (dir) =>
      setIndex((i) => {
        const next = i + dir;
        if (next < 0) return maxIndex;
        if (next > maxIndex) return 0;
        return next;
      }),
    [maxIndex]
  );

  // Clamp index if the viewport change shrinks the range
  useEffect(() => {
    setIndex((i) => Math.min(i, maxIndex));
  }, [maxIndex]);

  useEffect(() => {
    reducedMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  useEffect(() => {
    if (paused || reducedMotion.current) return;
    const t = setInterval(() => go(1), AUTOPLAY_MS);
    return () => clearInterval(t);
  }, [paused, go]);

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(dx) > 48) go(dx < 0 ? 1 : -1);
        touchStartX.current = null;
      }}
    >
      <div className="overflow-hidden rounded-3xl" role="region" aria-roledescription="carousel" aria-label="Countries we place candidates in">
        <div
          className="flex transition-transform duration-[450ms] ease-out"
          style={{ transform: `translateX(-${index * (100 / visible)}%)` }}
        >
          {slides.map((slide, i) => (
            <div key={slide.src} className="w-1/2 shrink-0 px-2.5 sm:w-1/3 lg:w-1/4">
              <div className="group relative aspect-[3/4] overflow-hidden rounded-2xl shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition-transform duration-[450ms] group-hover:scale-110"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/15 to-transparent transition-opacity duration-300 group-hover:from-teal-900/90"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 p-4">
                  <Icon name="mapPin" className="h-4 w-4 shrink-0 text-gold-400 transition-transform duration-300 group-hover:scale-125" />
                  <span className="text-sm font-extrabold uppercase tracking-wide text-white">{slide.label}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => go(-1)}
        aria-label="Previous country"
        className="absolute -left-2 sm:-left-5 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 rotate-180 items-center justify-center rounded-full bg-white text-navy-900 shadow-lg transition-all duration-200 hover:scale-110 hover:bg-teal-500"
      >
        <Icon name="arrowRight" className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={() => go(1)}
        aria-label="Next country"
        className="absolute -right-2 sm:-right-5 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-navy-900 shadow-lg transition-all duration-200 hover:scale-110 hover:bg-teal-500"
      >
        <Icon name="arrowRight" className="h-5 w-5" />
      </button>

      {/* Dots */}
      <div className="mt-6 flex items-center justify-center gap-2">
        {Array.from({ length: maxIndex + 1 }).map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Go to position ${i + 1}`}
            className={`h-2 rounded-full transition-all duration-200 ${
              i === index ? 'w-7 bg-teal-600' : 'w-2 bg-navy-200 hover:bg-teal-400 hover:scale-110'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
