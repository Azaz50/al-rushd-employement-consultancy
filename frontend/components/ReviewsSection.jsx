// ReviewsSection.jsx — reviews & ratings section: rating summary card +
// review cards. Reviews come from data/site.js (currently flagged SAMPLE
// until the agency supplies real Google/Facebook reviews).

import Reveal from './Reveal';
import RatingStars from './RatingStars';
import { reviews } from '../data/site';

function Avatar({ name }) {
  const initials = name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  return (
    <span
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-navy-800 font-display text-sm font-bold text-white transition-transform duration-300 group-hover:scale-110"
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}

export default function ReviewsSection({ limit, dark = false }) {
  const list = limit ? reviews.slice(0, limit) : reviews;
  const avg = (
    reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
  ).toFixed(1);

  return (
    <div>
      {/* Summary card */}
      <Reveal className="mx-auto mb-10 max-w-md">
        <div
          className={`flex items-center justify-center gap-5 rounded-2xl px-8 py-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-glow-gold ${
            dark ? 'glass-dark hover:border-gold-400/40' : 'border border-navy-100 bg-white hover:border-gold-500/40'
          }`}
        >
          <p className="font-display text-5xl font-extrabold text-gradient-gold">{avg}</p>
          <div>
            <RatingStars rating={Math.round(avg)} className="h-5 w-5" />
            <p className={`mt-1 text-xs font-semibold uppercase tracking-wider ${dark ? 'text-navy-100/70' : 'text-navy-700/75'}`}>
              Candidate satisfaction
            </p>
          </div>
        </div>
      </Reveal>

      {/* Review cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {list.map((review, i) => (
          <Reveal key={review.name} delay={(i % 3) * 80}>
            <figure
              className={`group flex h-full flex-col rounded-2xl p-6 shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow ${
                dark
                  ? 'border border-white/10 bg-white/[0.06] backdrop-blur hover:border-teal-400/40'
                  : 'border border-navy-100 bg-white hover:border-teal-500/40'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <Avatar name={review.name} />
                <div className="min-w-0">
                  <figcaption
                    className={`flex flex-wrap items-center gap-2 font-display text-sm font-bold ${dark ? 'text-white' : 'text-navy-950'}`}
                  >
                    {review.name}
                    {review.sample && (
                      <span className="rounded-full bg-gold-500/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold-500">
                        Sample
                      </span>
                    )}
                  </figcaption>
                  <p className={`truncate text-xs ${dark ? 'text-navy-100/60' : 'text-navy-700/75'}`}>{review.role}</p>
                </div>
              </div>
              <RatingStars rating={review.rating} className="mt-3.5 h-4 w-4" />
              <blockquote className={`mt-3 text-sm leading-relaxed ${dark ? 'text-navy-100/80' : 'text-navy-800/80'}`}>
                “{review.text}”
              </blockquote>
            </figure>
          </Reveal>
        ))}
      </div>

      {/* Owner note — honest placeholder notice */}
      <Reveal className="mx-auto mt-8 max-w-3xl">
        <p
          className={`rounded-2xl px-5 py-4 text-xs leading-relaxed ${
            dark ? 'bg-white/5 text-navy-100/60' : 'bg-navy-50 text-navy-700/80'
          }`}
        >
          Reviews shown are illustrative samples. Real candidate reviews will
          replace them as they are collected on our Google Business page.
        </p>
      </Reveal>
    </div>
  );
}
