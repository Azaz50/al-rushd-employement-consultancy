// Home page (/) — hero, who-we-are, moments slider, focus areas,
// countries carousel, placement sectors, reviews, process, CTA.

import Link from 'next/link';
import Image from 'next/image';
import Seo from '../components/Seo';
import HeroSection from '../components/HeroSection';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import CtaBand from '../components/CtaBand';
import ImageSlider from '../components/ImageSlider';
import CountryCarousel from '../components/CountryCarousel';
import CompanyWall from '../components/CompanyWall';
import ReviewsSection from '../components/ReviewsSection';
import { siteData, services, homeSlides, countrySlides } from '../data/site';

const steps = [
  {
    icon: 'briefcase',
    title: 'Submit your details',
    text: 'Share your CV and experience with us by WhatsApp, phone or by visiting our Barrackpore office.',
  },
  {
    icon: 'users',
    title: 'Screening & shortlisting',
    text: 'Our team reviews your profile against current employer requirements and guides you on suitable roles.',
  },
  {
    icon: 'interview',
    title: 'Client interview',
    text: 'Shortlisted candidates meet employers at client interviews — often organised in Kolkata.',
  },
  {
    icon: 'visa',
    title: 'Visa & travel support',
    text: 'Once selected, we assist with employment visa processing and pre-departure guidance.',
  },
];

export default function Home() {
  return (
    <>
      <Seo
        titleFull="Overseas Job Consultancy in Barrackpore | Al Rushd"
        description="Al Rushd is a trusted overseas job consultancy in Barrackpore, West Bengal — placing Indian candidates in Gulf hospitality, retail and security jobs. Enquire on WhatsApp."
        path="/"
      />
      <HeroSection />

      {/* About teaser */}
      <section className="py-20 lg:py-24" aria-labelledby="who-we-are">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="group relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl">
                <Image
                  src="/images/al-rushd-office-consultation.jpg"
                  alt="Consultant guiding a candidate at the Al Rushd overseas recruitment office in Barrackpore"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-[450ms] group-hover:scale-105"
                />
              </div>
              {/* floating glass badge */}
              <div className="glass-light absolute -bottom-6 left-6 right-6 flex items-center gap-3 rounded-2xl px-5 py-4 transition-all duration-300 hover:-translate-y-1 sm:right-auto">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-500/10 text-teal-600 transition-transform duration-300 hover:rotate-12">
                  <Icon name="compass" className="h-6 w-6" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-navy-950">
                    Barrackpore, West Bengal
                  </p>
                  <p className="text-xs text-navy-700/80">Shri Shri Guru Maa Complex, 45/41</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <p className="eyebrow">Who we are</p>
            <h2 id="who-we-are" className="mt-3 font-display text-3xl font-bold leading-tight text-navy-950 sm:text-4xl">
              Your trusted guide to overseas employment
            </h2>
            <p className="mt-5 text-base leading-relaxed text-navy-800/80">
              {siteData.name} is an overseas job placement and recruitment agency
              based in Barrackpore, West Bengal. We specialise in connecting
              Indian talent — freshers and experienced job seekers alike (ECR /
              ECNR) — with employers across the Gulf and select European
              placements.
            </p>
            <ul className="mt-6 space-y-3.5">
              {[
                'Focused on Gulf (GCC) recruitment: UAE, Qatar, Oman, Kuwait, Saudi Arabia and Bahrain',
                'Hospitality, retail & security staffing through a strong employer network',
                'Honest guidance on visas, interviews and documentation — no false promises',
              ].map((point) => (
                <li key={point} className="group flex items-start gap-3 transition-transform duration-300 hover:translate-x-1">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-500/10 text-teal-600 transition-all duration-300 group-hover:scale-110 group-hover:bg-teal-500 group-hover:text-white">
                    <Icon name="check" className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-sm leading-relaxed text-navy-800/85">{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/about" className="btn-outline-dark">
                More about us
                <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
              <Link href="/clients" className="btn-primary">
                Our clients & reviews
                <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Moments slider */}
      <section className="bg-navy-50 py-20 lg:py-24" aria-labelledby="moments">
        <div className="container-site">
          <SectionHeading
            eyebrow="From our desk"
            title="Moments from our office & counselling sessions"
            lead="Swipe through the everyday work that gets candidates from enquiry to departure."
          />
          <Reveal className="mx-auto mt-12 max-w-4xl">
            <ImageSlider slides={homeSlides} />
          </Reveal>
        </div>
      </section>

      {/* Services preview (dark section) */}
      <section className="relative overflow-hidden bg-navy-950 py-20 lg:py-24" aria-labelledby="focus-areas">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-hero-radial" />
        <div className="container-site relative">
          <SectionHeading
            dark
            eyebrow="What we do"
            title="Recruitment focus areas"
            lead="We place dependable, well-screened candidates in the industries Gulf employers hire for most."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {services.map((service, i) => (
              <Reveal key={service.title} delay={i * 80}>
                <ServiceCard service={service} dark />
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-teal-400 transition-all duration-300 hover:gap-3.5 hover:text-teal-300"
            >
              View all services &amp; candidate support
              <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Countries carousel */}
      <section className="py-20 lg:py-24" aria-labelledby="countries">
        <div className="container-site">
          <SectionHeading
            eyebrow="Where we place"
            title="We provide placement in the following countries"
            lead="Our employer network spans the six GCC states, with select placements in Europe."
          />
          <div className="mt-12">
            <CountryCarousel slides={countrySlides} />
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

      {/* Placement sectors */}
      <section className="bg-navy-50 py-20 lg:py-24" aria-labelledby="sectors">
        <div className="container-site">
          <SectionHeading
            eyebrow="Placements"
            title="We have provided placement in the following companies"
            lead="Recent openings handled by our team span these employer sectors across the Gulf."
          />
          <div className="mt-12">
            <CompanyWall />
          </div>
          <Reveal className="mt-8 text-center">
            <Link
              href="/clients"
              className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-teal-700 transition-all duration-300 hover:gap-3.5 hover:text-teal-600"
            >
              See our full clients page
              <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Reviews preview (dark) */}
      <section className="relative overflow-hidden bg-navy-950 py-20 lg:py-24" aria-labelledby="reviews-preview">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-hero-radial" />
        <div className="container-site relative">
          <SectionHeading
            dark
            eyebrow="Reviews & ratings"
            title="What candidates say about us"
            lead="Feedback from candidates we have guided through the process."
          />
          <div className="mt-12">
            <ReviewsSection limit={3} dark />
          </div>
          <Reveal className="mt-10 text-center">
            <Link
              href="/clients"
              className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-teal-400 transition-all duration-300 hover:gap-3.5 hover:text-teal-300"
            >
              Read all reviews on the clients page
              <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* How it works (light gray band) */}
      <section className="py-20 lg:py-24" aria-labelledby="process">
        <div className="container-site">
          <SectionHeading
            eyebrow="How it works"
            title="From application to departure — step by step"
            lead="A clear, honest process. You always know where your application stands."
          />
          <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 80}>
                <li className="relative h-full">
                  {i < steps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute left-14 top-7 hidden h-px w-[calc(100%-2rem)] bg-gradient-to-r from-teal-500/50 to-transparent lg:block"
                    />
                  )}
                  <div className="card-hover flex h-full flex-col rounded-2xl border border-navy-100 bg-white p-6 shadow-md hover:border-teal-500/40">
                    <div className="flex items-center gap-3">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-950 text-gold-400 transition-all duration-300 hover:rotate-6 hover:scale-105">
                        <Icon name={step.icon} className="h-6 w-6" />
                      </span>
                      <span className="font-display text-3xl font-extrabold text-navy-100">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-navy-950">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-navy-800/75">{step.text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-24" aria-label="Contact call to action">
        <CtaBand />
      </section>
    </>
  );
}
