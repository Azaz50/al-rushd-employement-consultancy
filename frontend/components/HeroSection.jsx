// HeroSection.jsx — full-screen hero with the generated world-map background,
// CSS-only floating particles, glass intro panel and CTAs.

import Link from 'next/link';
import Image from 'next/image';
import Icon from './Icon';
import { siteData } from '../data/site';

// Deterministic particle layout (avoids hydration mismatches)
const particles = [
  { left: '8%', top: '30%', size: 5, delay: '0s', dur: '13s' },
  { left: '16%', top: '62%', size: 4, delay: '2.2s', dur: '15s' },
  { left: '24%', top: '20%', size: 3, delay: '1.1s', dur: '12s' },
  { left: '38%', top: '70%', size: 6, delay: '3.4s', dur: '16s' },
  { left: '55%', top: '26%', size: 4, delay: '0.8s', dur: '14s' },
  { left: '66%', top: '58%', size: 5, delay: '2.9s', dur: '13.5s' },
  { left: '76%', top: '18%', size: 3, delay: '4.1s', dur: '12.5s' },
  { left: '86%', top: '46%', size: 5, delay: '1.7s', dur: '15.5s' },
  { left: '93%', top: '68%', size: 3, delay: '3.8s', dur: '11.8s' },
];

export default function HeroSection() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-navy-950" aria-label="Introduction">
      {/* Background image */}
      <Image
        src="/images/al-rushd-overseas-recruitment-hero.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center opacity-60"
      />
      {/* Legibility overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950/85 via-navy-950/55 to-navy-950/30" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/40" aria-hidden="true" />

      {/* Floating particles */}
      <div aria-hidden="true" className="absolute inset-0">
        {particles.map((p, i) => (
          <span
            key={i}
            className="particle"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              animationDelay: p.delay,
              animationDuration: p.dur,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container-site relative z-10 pb-24 pt-36 sm:pt-40">
        <div className="max-w-3xl animate-fade-up">
          <p className="glass-dark inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-teal-400">
            <Icon name="globe" className="h-4 w-4" />
            Overseas Recruitment — Barrackpore, West Bengal
          </p>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.12] text-white sm:text-5xl lg:text-6xl">
            Welcome to{' '}
            <span className="text-gradient-gold">Al Rushd</span>
            <br />
            Employment &amp; Consultancy
          </h1>

          <p className="mt-4 font-display text-lg font-semibold text-teal-300 sm:text-xl">
            {siteData.tagline}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-navy-100/85 sm:text-lg">
            An overseas job placement and recruitment agency serving freshers and
            experienced job seekers (ECR / ECNR) — specialising in the Gulf
            countries (UAE, Qatar, Oman, Kuwait, Saudi Arabia, Bahrain) and
            select European placements.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={siteData.whatsapp.waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <Icon name="whatsapp" className="h-5 w-5" />
              Submit Your CV
            </a>
            <Link href="/about" className="btn-outline-light">
              Learn More
              <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
          </div>

          {/* Trust strip */}
          <div className="mt-12 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { icon: 'compass', label: 'Guided visa assistance' },
              { icon: 'interview', label: 'Client interviews in Kolkata' },
              { icon: 'shield', label: 'Ethical, transparent process' },
            ].map((item) => (
              <div key={item.label} className="glass-dark flex items-center gap-3 rounded-xl px-4 py-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-500/15 text-teal-400">
                  <Icon name={item.icon} className="h-5 w-5" />
                </span>
                <span className="text-sm font-semibold text-white">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div aria-hidden="true" className="absolute bottom-6 left-1/2 -translate-x-1/2">
        <div className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-white/30 p-1.5">
          <span className="h-2.5 w-1 animate-bounce rounded-full bg-teal-400" />
        </div>
      </div>
    </section>
  );
}
