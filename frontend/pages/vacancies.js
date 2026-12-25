// Vacancies page (/vacancies) — since there is no backend, this page
// directs candidates to the agency's Instagram for live openings and to
// WhatsApp for applications, and shows clearly-labelled EXAMPLE openings
// so candidates understand the typical roles we handle.

import Link from 'next/link';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import FaqSection from '../components/FaqSection';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import CtaBand from '../components/CtaBand';
import { sampleVacancies, siteData } from '../data/site';

// FAQ content — MUST match the visible FaqSection below (used for FAQPage JSON-LD).
const vacanciesFaqs = [
  {
    q: 'Where can I see the latest Al Rushd job openings?',
    a: 'On our official Instagram page @al_rushd_overseas_jobs — every verified opening is published there first, with the country, role, salary and requirements in the caption. You can also enquire directly on WhatsApp.',
  },
  {
    q: 'How do I apply for a Gulf job through Al Rushd?',
    a: 'Send your CV, trade and experience on WhatsApp (+91 8697511676), call the office, or visit us in Barrackpore. If your profile matches a current requirement, our team will contact you with the details and next steps.',
  },
  {
    q: 'Are the roles shown on this page live vacancies?',
    a: 'No — the roles listed are examples showing the kind of positions we typically handle. They are clearly labelled “Example opening”. For current openings, always check our Instagram page or contact us directly.',
  },
  {
    q: 'Do I need work experience to get a Gulf job?',
    a: 'Not always — requirements differ by role and employer. Some hospitality, retail and security roles accept freshers; others need prior experience. We advise honestly after reviewing your profile.',
  },
  {
    q: 'What documents should I keep ready as a candidate?',
    a: 'Your passport (and whether it is ECR or ECNR), a CV with your experience details, education or experience certificates and recent photographs. We guide you on exactly what each employer requires.',
  },
  {
    q: 'Are there any charges to apply?',
    a: 'Enquiring and being shortlisted is free. Any service charges for processing are clearly communicated during counselling — and we never ask for money in exchange for a “guaranteed” job or visa.',
  },
];

export default function Vacancies() {
  return (
    <>
      <Seo
        titleFull="Gulf Jobs for Freshers & Experienced | Al Rushd Vacancies"
        description="Gulf jobs for Indian candidates — hotel jobs in Dubai, Qatar security roles and retail openings. Latest verified vacancies on our Instagram; apply directly on WhatsApp."
        path="/vacancies"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Vacancies', path: '/vacancies' },
        ]}
        faq={vacanciesFaqs}
      />
      <PageHero
        eyebrow="Vacancies"
        title="Current openings & how to apply"
        lead="Our openings change frequently. The latest verified job postings are always published on our Instagram page — and you can apply directly on WhatsApp."
      />

      {/* Instagram + WhatsApp channels */}
      <section className="py-16 lg:py-20" aria-labelledby="channels">
        <div className="container-site grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="card-hover relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-900 via-navy-950 to-navy-900 p-8 shadow-xl">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-hero-radial" />
              <div className="relative">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-gold-400">
                  <Icon name="instagram" className="h-7 w-7" />
                </span>
                <h2 id="channels" className="mt-5 font-display text-2xl font-bold text-white">
                  Follow us for the latest jobs
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-navy-100/80">
                  For the latest job postings, please visit our Instagram page —
                  every verified opening is published there first, with the
                  country, role and requirements in the caption.
                </p>
                <a
                  href={siteData.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold mt-6"
                >
                  <Icon name="instagram" className="h-5 w-5" />
                  @al_rushd_overseas_jobs
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="card-hover rounded-3xl border border-teal-500/30 bg-teal-500/5 p-8 shadow-md">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-500/15 text-teal-600">
                <Icon name="whatsapp" className="h-7 w-7" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-bold text-navy-950">
                Apply directly on WhatsApp
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-navy-800/80">
                Send us your CV, your trade and your experience level. If your
                profile matches a current requirement, our team will contact you
                with the details and next steps.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={siteData.whatsapp.waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <Icon name="whatsapp" className="h-5 w-5" />
                  Chat now
                </a>
                <a href={`tel:${siteData.phones[0].tel}`} className="btn-outline-dark">
                  <Icon name="phone" className="h-4 w-4" />
                  {siteData.phones[0].number}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Example openings */}
      <section className="bg-navy-50 py-16 lg:py-20" aria-labelledby="examples">
        <div className="container-site">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center">What we typically recruit for</p>
            <h2 id="examples" className="mt-3 font-display text-3xl font-bold text-navy-950 sm:text-4xl">
              Example openings
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-navy-800/80 sm:text-base">
              The roles below are <strong>examples only</strong> — they show the
              kind of positions we handle. They are not guaranteed live
              vacancies. For current openings, always check our Instagram page
              or contact us directly.
            </p>
          </Reveal>

          <ul className="mt-12 grid gap-6 md:grid-cols-3" aria-label="Example job openings">
            {sampleVacancies.map((job, i) => (
              <Reveal key={job.title} delay={i * 110}>
                <li className="card-hover flex h-full flex-col rounded-2xl border border-navy-100 bg-white p-6 shadow-md hover:border-teal-500/40">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-navy-950 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-gold-400">
                      {job.flagged}
                    </span>
                    <Icon name="briefcase" className="h-5 w-5 text-teal-600" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-navy-950">{job.title}</h3>
                  <p className="mt-1 text-xs font-bold uppercase tracking-wider text-navy-600/70">
                    {job.category}
                  </p>
                  <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-navy-800/80">
                    <Icon name="mapPin" className="h-4 w-4 text-teal-600" />
                    {job.location}
                  </p>
                  <a
                    href={siteData.whatsapp.waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-navy-900/15 py-2.5 text-xs font-bold uppercase tracking-wide text-navy-900 transition-all duration-300 hover:border-teal-600 hover:bg-teal-600 hover:text-white"
                  >
                    Enquire about this role
                    <Icon name="arrowRight" className="h-3.5 w-3.5" />
                  </a>
                </li>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-8 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-teal-700 transition-all duration-300 hover:gap-3.5 hover:text-teal-600"
            >
              Learn more about our recruitment focus areas
              <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* FAQ (matches FAQPage JSON-LD in <Seo>) */}
      <FaqSection
        id="vacancies-faq"
        eyebrow="Applying"
        title="Frequently asked questions"
        lead="How our application process works — from first enquiry to shortlisting."
        faqs={vacanciesFaqs}
        wrapClassName="py-16 lg:py-20"
      />

      {/* CTA */}
      <section className="py-20 lg:py-24" aria-label="Contact call to action">
        <CtaBand
          title="Don't see your role listed?"
          text="Requirements change often. Send us your CV anyway — we shortlist for new requirements every week and will reach out when your profile matches."
        />
      </section>
    </>
  );
}
