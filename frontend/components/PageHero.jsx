// PageHero.jsx — compact banner used at the top of inner pages.

import Breadcrumbs from './Breadcrumbs';

export default function PageHero({ eyebrow, title, lead, breadcrumbLabel }) {
  return (
    <section className="relative overflow-hidden bg-navy-950 pb-16 pt-36 sm:pb-20 sm:pt-44">
      {/* decorative glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-hero-radial" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-teal-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-gold-500/10 blur-3xl"
      />
      <div className="container-site relative z-10">
        <Breadcrumbs label={breadcrumbLabel} />
        <p className="eyebrow mt-4 !text-teal-400">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl font-display text-3xl font-extrabold leading-tight text-white sm:text-5xl">
          {title}
        </h1>
        {lead && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-navy-100/80 sm:text-lg">
            {lead}
          </p>
        )}
      </div>
    </section>
  );
}
