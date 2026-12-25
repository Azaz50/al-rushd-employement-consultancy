// 404 page — keeps lost visitors oriented.

import Link from 'next/link';
import Seo from '../components/Seo';
import Icon from '../components/Icon';
import { navLinks } from '../data/site';

export default function Custom404() {
  return (
    <>
      <Seo
        titleFull="Page Not Found | Al Rushd"
        description="The page you were looking for could not be found."
        noindex
      />
      <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-navy-950 pt-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-hero-radial" />
        <div className="container-site relative py-20 text-center">
          <p className="font-display text-7xl font-extrabold text-gradient-gold sm:text-8xl">404</p>
          <h1 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
            This page has sailed away
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-navy-100/75">
            The link you followed may be broken, or the page may have moved.
            Use the links below to find your way back.
          </p>
          <nav aria-label="Site links" className="mt-8">
            <ul className="flex flex-wrap items-center justify-center gap-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="btn-outline-light !px-5 !py-2.5 !text-xs"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-teal-400 transition-colors hover:text-teal-300"
          >
            <Icon name="arrowRight" className="h-4 w-4 rotate-180" />
            Back to homepage
          </Link>
        </div>
      </section>
    </>
  );
}
