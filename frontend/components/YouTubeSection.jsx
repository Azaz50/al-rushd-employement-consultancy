// YouTubeSection.jsx — video section driven by siteData.youtubeVideoIds.
// When video IDs exist they render as click-to-play lite embeds (fast,
// no heavy iframe until needed). When the channel has no videos yet, a
// subscribe CTA card is shown instead.

import { useState } from 'react';
import Icon from './Icon';
import Reveal from './Reveal';
import { siteData } from '../data/site';

function LiteYouTube({ videoId, title }) {
  const [play, setPlay] = useState(false);
  return (
    <div className="group relative aspect-video w-full overflow-hidden rounded-2xl bg-navy-950 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {play ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <>
          <img
            src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
            alt={title}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[450ms] group-hover:scale-105"
          />
          <button
            type="button"
            onClick={() => setPlay(true)}
            aria-label={`Play video: ${title}`}
            className="absolute inset-0 flex items-center justify-center bg-navy-950/30 transition-colors duration-300 hover:bg-navy-950/10"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-white shadow-lg transition-transform duration-200 group-hover:scale-110">
              {/* YouTube play triangle */}
              <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
                <path d="M8 5.5v13l11-6.5-11-6.5z" />
              </svg>
            </span>
          </button>
        </>
      )}
    </div>
  );
}

export default function YouTubeSection() {
  const videos = siteData.youtubeVideoIds;

  if (videos.length === 0) {
    return (
      <Reveal className="mx-auto max-w-2xl">
        <a
          href={siteData.youtube}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col items-center gap-4 rounded-3xl bg-gradient-to-br from-navy-900 via-navy-950 to-navy-900 p-9 text-center shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-glow"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-600/15 text-red-500 transition-all duration-300 group-hover:scale-110 group-hover:bg-red-600 group-hover:text-white">
            {/* YouTube logo */}
            <svg viewBox="0 0 24 24" className="h-8 w-8 fill-current" aria-hidden="true">
              <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.5 15.5v-7l6.5 3.5-6.5 3.5z" />
            </svg>
          </span>
          <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
            Our video updates live on YouTube
          </h3>
          <p className="max-w-md text-sm leading-relaxed text-navy-100/75">
            We are building our video library — interview preparation tips,
            client interviews and success stories. Subscribe to our official
            channel so you never miss an upload.
          </p>
          <span className="btn-gold mt-1">
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
              <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.5 15.5v-7l6.5 3.5-6.5 3.5z" />
            </svg>
            Visit our YouTube channel
          </span>
        </a>
      </Reveal>
    );
  }

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((video, i) => (
          <Reveal key={video.id} delay={(i % 3) * 80}>
            <LiteYouTube videoId={video.id} title={video.title} />
            <p className="mt-3 px-1 text-xs font-semibold text-navy-700/80">{video.title}</p>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-9 text-center">
        <a href={siteData.youtube} target="_blank" rel="noopener noreferrer" className="btn-outline-dark">
          More on YouTube
          <Icon name="arrowRight" className="h-4 w-4" />
        </a>
      </Reveal>
    </>
  );
}
