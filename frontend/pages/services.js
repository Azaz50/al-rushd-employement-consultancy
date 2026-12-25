// Services page (/services) — recruitment focus areas + candidate support.

import Link from 'next/link';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import FaqSection from '../components/FaqSection';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import CtaBand from '../components/CtaBand';
import { services, supportServices, siteData } from '../data/site';

// FAQ content — MUST match the visible FaqSection below (used for FAQPage JSON-LD).
const servicesFaqs = [
  {
    q: 'How do I apply for overseas jobs through Al Rushd?',
    a: 'Visit our Barrackpore office during working hours, send your details on WhatsApp (+91 8697511676), or call us. We discuss your experience, passport category (ECR / ECNR) and preferred country, then guide you towards matching requirements.',
  },
  {
    q: 'Which countries do you place candidates in?',
    a: 'Our core network covers the six Gulf (GCC) countries — the United Arab Emirates, Qatar, Oman, Kuwait, Saudi Arabia and Bahrain — along with select European placements.',
  },
  {
    q: 'What kinds of roles do you recruit for?',
    a: 'Hospitality & hotels (waiters, stewards, room attendants, kitchen staff), retail & sales (salespersons, cashiers, warehouse helpers) and security personnel (security guards, gatekeepers, timekeepers).',
  },
  {
    q: 'Can freshers apply for Gulf jobs?',
    a: 'Yes. We counsel freshers and experienced candidates alike, explain every step in plain language, and honestly tell you which roles suit your profile before you decide.',
  },
  {
    q: 'Do you help with the employment visa process?',
    a: 'Yes. Once a candidate is selected, we assist with employment visa processing and documentation, guiding you step by step until you are ready to travel.',
  },
  {
    q: 'Do you guarantee a job or a visa?',
    a: 'No — and no genuine agency can. Employers make all hiring decisions and visas are subject to government approvals. We never promise a job or visa in exchange for any payment; beware of anyone who does.',
  },
];

export default function Services() {
  return (
    <>
      <Seo
        titleFull="Gulf Job Consultancy Services in Kolkata | Al Rushd"
        description="Gulf job consultancy services from Barrackpore, Kolkata — overseas hospitality jobs, retail & security staffing, visa assistance and client interviews."
        path="/services"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
        ]}
        faq={servicesFaqs}
      />
      <PageHero
        eyebrow="Services & specialties"
        title="Recruitment focus areas & candidate support"
        lead="From hotel kitchens to hypermarket floors and security posts — we connect dependable candidates with the roles employers need filled."
      />

      {/* Focus areas */}
      <section className="py-20 lg:py-24" aria-labelledby="focus">
        <div className="container-site">
          <SectionHeading
            eyebrow="Industries"
            title="Where we place candidates"
            lead="Three core industries, one honest process. Roles are filled through authorized overseas employment channels, and employers make all final hiring decisions."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {services.map((service, i) => (
              <Reveal key={service.title} delay={i * 120}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-8 text-center">
            <Link
              href="/vacancies"
              className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-teal-700 transition-all duration-300 hover:gap-3.5 hover:text-teal-600"
            >
              See example openings &amp; how to apply
              <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Candidate support (dark) */}
      <section className="relative overflow-hidden bg-navy-950 py-20 lg:py-24" aria-labelledby="support">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-hero-radial" />
        <div className="container-site relative">
          <SectionHeading
            dark
            eyebrow="Candidate support"
            title="With you at every step"
            lead="Getting selected is only part of the journey. We stay involved until you are ready to fly."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {supportServices.map((s, i) => (
              <Reveal key={s.title} delay={i * 80}>
                <div className="glass-dark card-hover group h-full rounded-2xl p-7 hover:border-teal-400/40">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-500/15 text-gold-400 transition-all duration-300 group-hover:scale-110 group-hover:bg-gold-400 group-hover:text-navy-950">
                    <Icon name={s.icon} className="h-7 w-7" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold text-white">{s.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-navy-100/75">{s.description}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Anti-scam note */}
          <Reveal delay={200} className="mx-auto mt-12 max-w-3xl">
            <div className="flex gap-4 rounded-2xl border border-gold-500/30 bg-gold-500/10 p-6">
              <Icon name="alert" className="h-6 w-6 shrink-0 text-gold-400" />
              <div>
                <h3 className="font-display text-base font-bold text-gold-300">
                  A note on safety — beware of imposters
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-100/80">
                  Always verify that you are dealing with our official office or
                  numbers ({siteData.phones.map((p) => p.number).join(', ')}).
                  We do not ask for money beyond clearly communicated service
                  fees, and we never "guarantee" a job or visa for a payment.
                  When in doubt, call us directly or visit the Barrackpore
                  office before paying anyone.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ (matches FAQPage JSON-LD in <Seo>) */}
      <FaqSection
        id="services-faq"
        eyebrow="Common questions"
        title="Frequently asked questions"
        lead="Straight answers about how our recruitment process works. If anything is unclear, message us on WhatsApp — we answer honestly."
        faqs={servicesFaqs}
        wrapClassName="bg-navy-50 py-16 lg:py-20"
      />

      {/* Apply CTA */}
      <section className="py-20 lg:py-24" aria-label="Contact call to action">
        <CtaBand
          title="Think you're a fit for one of these roles?"
          text="Send your CV with your trade and experience — our team will let you know honestly if we have a matching requirement."
        />
      </section>
    </>
  );
}
