// CtaBand.jsx — shared call-to-action band used near the bottom of pages.

import Link from 'next/link';
import Icon from './Icon';
import Reveal from './Reveal';
import { siteData } from '../data/site';

export default function CtaBand({
  title = 'Ready to take the next step in your career?',
  text = 'Send us your details or visit our Barrackpore office — our team will guide you honestly through every step.',
}) {
  return (
    <Reveal className="container-site">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-900 via-navy-950 to-navy-900 px-6 py-12 text-center shadow-xl sm:px-12 sm:py-14">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-hero-radial" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-teal-500/10 blur-3xl"
        />
        <h2 className="relative font-display text-2xl font-extrabold text-white sm:text-3xl">
          {title}
        </h2>
        <p className="relative mx-auto mt-3 max-w-xl text-sm leading-relaxed text-navy-100/80 sm:text-base">
          {text}
        </p>
        <div className="relative mt-7 flex flex-wrap items-center justify-center gap-4">
          <a
            href={siteData.whatsapp.waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <Icon name="whatsapp" className="h-5 w-5" />
            Submit Your CV
          </a>
          <Link href="/contact" className="btn-outline-light">
            Visit Our Office
            <Icon name="arrowRight" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </Reveal>
  );
}
