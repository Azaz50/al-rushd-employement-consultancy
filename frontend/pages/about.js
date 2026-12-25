// About page (/about) — company overview, mission & values, who we serve.

import Link from 'next/link';
import Image from 'next/image';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import CtaBand from '../components/CtaBand';
import { siteData, coreValues, services } from '../data/site';

export default function About() {
  return (
    <>
      <Seo
        titleFull="About Al Rushd | Overseas Recruitment Agency in West Bengal"
        description="Al Rushd Employment & Consultancy is an overseas recruitment agency in West Bengal — guiding freshers & experienced candidates (ECR/ECNR) to Gulf employers."
        path="/about"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ]}
      />
      <PageHero
        eyebrow="About us"
        title="Honest recruitment, built on trust"
        lead="Al Rushd Employment & Consultancy is an overseas job placement and recruitment agency based in Barrackpore, West Bengal."
      />

      {/* Company overview */}
      <section className="py-20 lg:py-24" aria-labelledby="overview">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Who we are</p>
            <h2 id="overview" className="mt-3 font-display text-3xl font-bold leading-tight text-navy-950 sm:text-4xl">
              Overseas placement experts from Barrackpore
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-navy-800/80">
              <p>
                Al Rushd Employment &amp; Consultancy is an overseas job
                placement and recruitment agency serving freshers and
                experienced job seekers (ECR / ECNR) from West Bengal and
                across India. Our office is located at Shri Shri Guru Maa
                Complex, 45/41, Barrackpore — where candidates can walk in for
                counselling and documentation support.
              </p>
              <p>
                We specialise in placements across the Gulf countries — the
                United Arab Emirates, Qatar, Oman, Kuwait, Saudi Arabia and
                Bahrain — along with select European placements. Our
                recruitment focus covers hospitality and hotels, retail and
                hypermarkets, and security personnel, supported by a strong
                network of overseas employers.
              </p>
              <p>
                We assist candidates with employment visa processing, arrange
                client interviews (often held in Kolkata), and offer career
                guidance — so that every decision you make is an informed one.
              </p>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="group relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl">
                <Image
                  src="/images/al-rushd-office-consultation.jpg"
                  alt="Al Rushd consultants reviewing overseas job documents with a candidate at the Barrackpore office"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-[450ms] group-hover:scale-105"
                />
              </div>
              <div className="glass-light absolute -bottom-6 right-6 hidden items-center gap-3 rounded-2xl px-5 py-4 transition-all duration-300 hover:-translate-y-1 sm:flex">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-500/15 text-gold-600 transition-transform duration-300 hover:rotate-12">
                  <Icon name="globe" className="h-6 w-6" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-navy-950">GCC + Europe</p>
                  <p className="text-xs text-navy-700/80">Placement destinations</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Official brand lockup */}
      <section aria-label="Our official logo" className="pb-4">
        <div className="container-site">
          <Reveal>
            <div className="group mx-auto flex max-w-2xl items-center justify-center rounded-3xl border border-navy-100 bg-white px-8 py-10 shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
              <Image
                src="/images/logo-full.png"
                alt="Al Rushd Employment & Consultancy official logo — globe emblem with gold compass star"
                width={520}
                height={181}
                loading="lazy"
                className="h-auto w-full max-w-md object-contain transition-transform duration-[450ms] group-hover:scale-[1.03]"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & values (dark) */}
      <section className="relative overflow-hidden bg-navy-950 py-20 lg:py-24" aria-labelledby="mission">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-hero-radial" />
        <div className="container-site relative">
          <SectionHeading
            dark
            eyebrow="Mission & values"
            title="What guides our work"
            lead="Recruitment decisions shape people's lives and families. We hold ourselves to a standard that reflects that."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {coreValues.map((value, i) => (
              <Reveal key={value.title} delay={i * 80}>
                <div className="glass-dark card-hover group h-full rounded-2xl p-7 hover:border-teal-400/40">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-500/15 text-teal-400 transition-all duration-300 group-hover:scale-110 group-hover:bg-teal-400 group-hover:text-navy-950">
                    <Icon name={value.icon} className="h-7 w-7" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold text-white">{value.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-navy-100/75">{value.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Who we serve + focus */}
      <section className="py-20 lg:py-24" aria-labelledby="serve">
        <div className="container-site grid gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Who we serve</p>
            <h2 id="serve" className="mt-3 font-display text-3xl font-bold leading-tight text-navy-950 sm:text-4xl">
              Freshers &amp; experienced candidates (ECR / ECNR)
            </h2>
            <p className="mt-5 text-base leading-relaxed text-navy-800/80">
              Whether you are applying for your first overseas role or you
              already have experience abroad, our team explains the process in
              plain language — including what your passport category (ECR or
              ECNR) means for your application, and what documents employers
              will ask for.
            </p>
            <ul className="mt-6 space-y-3.5">
              {[
                'First-time job seekers looking for a safe, guided start abroad',
                'Experienced hospitality, retail and security professionals',
                'Candidates who need clarity on visas, contracts and travel',
              ].map((point) => (
                <li key={point} className="group flex items-start gap-3 transition-transform duration-300 hover:translate-x-1">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-500/10 text-teal-600 transition-all duration-300 group-hover:scale-110 group-hover:bg-teal-500 group-hover:text-white">
                    <Icon name="check" className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-sm leading-relaxed text-navy-800/85">{point}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={140}>
            <div className="rounded-3xl border border-navy-100 bg-navy-50 p-8">
              <h3 className="font-display text-xl font-bold text-navy-950">Industries we recruit for</h3>
              <ul className="mt-5 space-y-4">
                {services.map((s) => (
                  <li key={s.title} className="group flex items-start gap-4 rounded-2xl bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-500/10 text-teal-600 transition-all duration-300 group-hover:scale-110 group-hover:bg-navy-950 group-hover:text-gold-400">
                      <Icon name={s.icon} className="h-6 w-6" />
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold text-navy-950">{s.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-navy-800/70">
                        {s.roles.join(' · ')}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs leading-relaxed text-navy-700/70">
                Positions are filled through authorized overseas employment
                channels, and employers make all final hiring decisions.{' '}
                <Link
                  href="/services"
                  className="font-bold text-teal-700 underline underline-offset-2 transition-colors hover:text-teal-600"
                >
                  Explore our services &amp; candidate support
                </Link>
                .
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20 lg:pb-24" aria-label="Contact call to action">
        <CtaBand
          title="Come and meet us in Barrackpore"
          text="Walk in during office hours or message us on WhatsApp — we're happy to answer questions before you commit to anything."
        />
      </section>
    </>
  );
}
