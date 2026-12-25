// FaqSection.jsx — accessible FAQ accordion using native <details> (zero JS,
// crawlable text). The SAME questions/answers must be passed to <Seo faq={…}>
// on that page so the FAQPage JSON-LD matches the visible content exactly
// (Google requirement for FAQ rich results).

import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function FaqSection({ faqs, id, eyebrow = 'FAQ', title, lead, dark = false, wrapClassName = 'py-20 lg:py-24' }) {
  return (
    <section id={id} className={wrapClassName} aria-label={title}>
      <div className="container-site">
        <SectionHeading eyebrow={eyebrow} title={title} lead={lead} dark={dark} />
        <div className="mx-auto mt-12 max-w-3xl space-y-4">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 60}>
              <details
                className={`group rounded-2xl border p-0 shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg ${
                  dark
                    ? 'glass-dark border-white/10 hover:border-teal-400/40'
                    : 'border-navy-100 bg-white hover:border-teal-500/40'
                }`}
              >
                <summary
                  className={`flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 [&::-webkit-details-marker]:hidden ${
                    dark ? 'text-white' : 'text-navy-950'
                  }`}
                >
                  <h3 className="font-display text-base font-bold leading-snug sm:text-lg">
                    {f.q}
                  </h3>
                  <span
                    aria-hidden="true"
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 group-open:rotate-45 ${
                      dark ? 'bg-teal-500/15 text-teal-400' : 'bg-teal-500/10 text-teal-600'
                    }`}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                      <path strokeLinecap="round" d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </summary>
                <div className="px-6 pb-6">
                  <p
                    className={`text-sm leading-relaxed ${
                      dark ? 'text-navy-100/75' : 'text-navy-800/80'
                    }`}
                  >
                    {f.a}
                  </p>
                </div>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
