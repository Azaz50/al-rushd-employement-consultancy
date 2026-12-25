// AnimatedText.jsx — word-by-word staggered reveal for headings.
// Fast (0.45s per word, 40ms stagger) — snappy, not slow.
// Honors prefers-reduced-motion via CSS (words appear instantly).

import { useEffect, useRef } from 'react';

export default function AnimatedText({ text, className = '', as: Tag = 'h2' }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const words = Array.from(el.querySelectorAll('.at-word'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            words.forEach((w, i) => {
              w.style.transitionDelay = `${i * 40}ms`;
              w.classList.add('at-visible');
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3, rootMargin: '0px 0px -30px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [text]);

  return (
    <Tag ref={ref} className={`at-heading ${className}`} aria-label={text}>
      {text.split(' ').map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="at-word"
          aria-hidden="true"
        >
          {word}
        </span>
      ))}
    </Tag>
  );
}
