// InstagramSection.jsx — embeds real Instagram reels/posts from the
// agency's official profile using Instagram's official embed.js.
// Each embed is wrapped in a styled card; if Instagram fails to render
// the embed (blocked network, login walls), a graceful fallback card
// with a direct link is shown instead — the section never looks broken.

import { useEffect, useRef } from 'react';
import Script from 'next/script';
import Icon from './Icon';
import Reveal from './Reveal';
import { siteData } from '../data/site';

function InstagramCard({ url, label }) {
  const wrapRef = useRef(null);
  const fallbackRef = useRef(null);

  useEffect(() => {
    // Process embeds after mount (handles client-side navigation)
    const process = () => {
      if (window.instgrm && window.instgrm.Embeds) {
        window.instgrm.Embeds.process();
      }
    };
    process();

    // If Instagram hasn't replaced the blockquote within 6s, show fallback
    const timer = setTimeout(() => {
      const wrap = wrapRef.current;
      if (wrap && !wrap.querySelector('iframe')) {
        wrap.style.display = 'none';
        if (fallbackRef.current) fallbackRef.current.style.display = 'flex';
      }
    }, 6000);
    return () => clearTimeout(timer);
  }, [url]);

  return (
    <div className="flex flex-col">
      {/* Official embed */}
      <div
        ref={wrapRef}
        className="ig-embed-wrap mx-auto w-full max-w-[420px] overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
      >
        <blockquote
          className="instagram-media"
          data-instgrm-permalink={url}
          data-instgrm-version="14"
          style={{
            background: '#FFF',
            border: 0,
            borderRadius: '3px',
            boxShadow: 'none',
            margin: '1px',
            maxWidth: '420px',
            minWidth: '0',
            padding: 0,
            width: 'calc(100% - 2px)',
          }}
          data-instgrm-captioned
          data-instgrm-data-permission
        >
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="block p-4 text-xs font-semibold text-navy-800"
          >
            View this post on Instagram
          </a>
        </blockquote>
      </div>

      {/* Graceful fallback card */}
      <a
        ref={fallbackRef}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        style={{ display: 'none' }}
        className="group mx-auto flex w-full max-w-[420px] flex-col items-center gap-3 rounded-2xl bg-gradient-to-br from-navy-900 via-navy-950 to-navy-900 p-7 text-center shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-glow"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-gold-400 transition-transform duration-300 group-hover:scale-110">
          <Icon name="instagram" className="h-7 w-7" />
        </span>
        <span className="text-sm font-bold text-white">{label}</span>
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-400 transition-colors group-hover:text-teal-300">
          Watch on Instagram
          <Icon name="arrowRight" className="h-3.5 w-3.5" />
        </span>
      </a>

      <p className="mt-3 px-1 text-center text-xs font-semibold leading-relaxed text-navy-700/80 sm:text-left">
        {label}
      </p>
    </div>
  );
}

export default function InstagramSection({ embeds }) {
  return (
    <>
      {/* Instagram official embed script — loaded once per page */}
      <Script
        src="https://www.instagram.com/embed.js"
        strategy="afterInteractive"
        onLoad={() => {
          if (window.instgrm && window.instgrm.Embeds) {
            window.instgrm.Embeds.process();
          }
        }}
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {embeds.map((embed, i) => (
          <Reveal key={embed.url} delay={(i % 4) * 80}>
            <InstagramCard url={embed.url} label={embed.label} />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-9 text-center">
        <a
          href={siteData.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline-dark"
        >
          <Icon name="instagram" className="h-5 w-5" />
          Follow @al_rushd_overseas_jobs
        </a>
      </Reveal>
    </>
  );
}
