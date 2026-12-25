// ImageSlider.jsx — full-bleed image slider with arrows, dots, autoplay,
// touch swipe and keyboard support. Transitions are 450ms (normal speed,
// not slow). Pauses on hover/focus and respects prefers-reduced-motion.

import { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import Icon from './Icon';

const AUTOPLAY_MS = 4000;

export default function ImageSlider({ slides, aspect = 'aspect-[16/9]', priorityFirst = false }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(null);
  const reducedMotion = useRef(false);

  const go = useCallback(
    (dir) => setIndex((i) => (i + dir + slides.length) % slides.length),
    [slides.length]
  );

  // Respect reduced motion: no autoplay
  useEffect(() => {
    reducedMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  useEffect(() => {
    if (paused || reducedMotion.current) return;
    const t = setInterval(() => go(1), AUTOPLAY_MS);
    return () => clearInterval(t);
  }, [paused, go]);

  // Keyboard navigation when the slider has focus
  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') go(-1);
    if (e.key === 'ArrowRight') go(1);
  };

  return (
    <div
      className={`group/slider relative w-full overflow-hidden rounded-3xl shadow-xl ${aspect}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={onKeyDown}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(dx) > 48) go(dx < 0 ? 1 : -1);
        touchStartX.current = null;
      }}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Photo slider"
    >
      {slides.map((slide, i) => (
        <div
          key={slide.src + i}
          className={`absolute inset-0 transition-[opacity,transform] duration-[450ms] ease-out ${
            i === index ? 'opacity-100 translate-x-0 z-10' : 'opacity-0 translate-x-6 z-0 pointer-events-none'
          }`}
          aria-hidden={i !== index}
        >
          <Image
            src={slide.src}
            alt={slide.alt || slide.caption}
            fill
            priority={priorityFirst && i === 0}
            loading={priorityFirst && i === 0 ? 'eager' : 'lazy'}
            sizes="(max-width: 1024px) 100vw, 80vw"
            className="object-cover transition-transform duration-[450ms] group-hover/slider:scale-[1.03]"
          />
          {/* caption overlay */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/85 via-navy-950/30 to-transparent p-5 pt-14 sm:p-7 sm:pt-20">
            <p className="text-sm font-bold text-white sm:text-base">{slide.caption}</p>
          </div>
        </div>
      ))}

      {/* Arrows */}
      <button
        type="button"
        onClick={() => go(-1)}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 rotate-180 items-center justify-center rounded-full bg-navy-950/55 text-white backdrop-blur transition-all duration-200 hover:scale-110 hover:bg-teal-500 hover:text-navy-950"
      >
        <Icon name="arrowRight" className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={() => go(1)}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-navy-950/55 text-white backdrop-blur transition-all duration-200 hover:scale-110 hover:bg-teal-500 hover:text-navy-950"
      >
        <Icon name="arrowRight" className="h-5 w-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 right-5 z-20 flex items-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
            className={`h-2 rounded-full transition-all duration-200 ${
              i === index ? 'w-7 bg-gold-400' : 'w-2 bg-white/50 hover:bg-white/80 hover:scale-110'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
