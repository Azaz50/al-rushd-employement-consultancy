// Contact page (/contact) — contact details, office hours, Google Maps
// embed and an accessible enquiry form (opens a prefilled WhatsApp message).

import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import ContactForm from '../components/ContactForm';
import { siteData } from '../data/site';

const mapSrc =
  'https://maps.google.com/maps?q=' +
  encodeURIComponent(siteData.address.full) +
  '&t=&z=15&ie=UTF8&iwloc=&output=embed';

const mapLink =
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent(siteData.address.full);

export default function Contact() {
  return (
    <>
      <Seo
        titleFull="Contact Us | Abroad Job Consultancy in Kolkata — Al Rushd"
        description="Abroad job consultancy near Kolkata — visit Al Rushd in Barrackpore or call +91 8820061910 / WhatsApp +91 8697511676 for overseas Gulf job enquiries."
        path="/contact"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ]}
      />
      <PageHero
        eyebrow="Contact us"
        title="We're here to help you plan your move"
        lead="Call, WhatsApp, or visit our Barrackpore office. We answer honestly — even when the honest answer is 'this role isn't right for you'."
      />

      {/* Contact cards */}
      <section className="py-16 lg:py-20" aria-labelledby="details">
        <div className="container-site grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Reveal>
            <div className="card-hover h-full rounded-2xl border border-navy-100 bg-white p-6 shadow-md hover:border-teal-500/40">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-500/10 text-teal-600">
                <Icon name="mapPin" className="h-6 w-6" />
              </span>
              <h2 className="mt-4 font-display text-base font-bold text-navy-950">Visit us</h2>
              <address className="mt-2 text-sm not-italic leading-relaxed text-navy-800/80">
                {siteData.address.line1},<br />
                {siteData.address.line2}
              </address>
              <a
                href={mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-teal-700 transition-colors hover:text-teal-600"
              >
                Get directions
                <Icon name="arrowRight" className="h-3.5 w-3.5" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <div className="card-hover h-full rounded-2xl border border-navy-100 bg-white p-6 shadow-md hover:border-teal-500/40">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-500/10 text-teal-600">
                <Icon name="phone" className="h-6 w-6" />
              </span>
              <h2 className="mt-4 font-display text-base font-bold text-navy-950">Call us</h2>
              <ul className="mt-2 space-y-1.5">
                {siteData.phones.map((p) => (
                  <li key={p.tel}>
                    <a
                      href={`tel:${p.tel}`}
                      className="text-sm font-semibold text-navy-800/85 transition-colors hover:text-teal-700"
                    >
                      {p.number}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={180}>
            <div className="card-hover h-full rounded-2xl border border-navy-100 bg-white p-6 shadow-md hover:border-teal-500/40">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-500/10 text-teal-600">
                <Icon name="whatsapp" className="h-6 w-6" />
              </span>
              <h2 className="mt-4 font-display text-base font-bold text-navy-950">WhatsApp</h2>
              <p className="mt-2 text-sm text-navy-800/80">
                <a
                  href={siteData.whatsapp.waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold transition-colors hover:text-teal-700"
                >
                  {siteData.whatsapp.number}
                </a>
              </p>
              <p className="mt-1 text-xs text-navy-700/70">Fastest way to reach our team.</p>
            </div>
          </Reveal>

          <Reveal delay={270}>
            <div className="card-hover h-full rounded-2xl border border-navy-100 bg-white p-6 shadow-md hover:border-teal-500/40">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-500/10 text-teal-600">
                <Icon name="instagram" className="h-6 w-6" />
              </span>
              <h2 className="mt-4 font-display text-base font-bold text-navy-950">Instagram</h2>
              <p className="mt-2 text-sm text-navy-800/80">
                <a
                  href={siteData.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold transition-colors hover:text-teal-700"
                >
                  @al_rushd_overseas_jobs
                </a>
              </p>
              <p className="mt-1 text-xs text-navy-700/70">Latest openings, posted first here.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Form + hours + map */}
      <section className="bg-navy-50 py-16 lg:py-20" aria-labelledby="enquiry">
        <div className="container-site grid gap-10 lg:grid-cols-5">
          {/* Form */}
          <Reveal className="lg:col-span-3">
            <h2 id="enquiry" className="sr-only">
              Enquiry form
            </h2>
            <ContactForm />
          </Reveal>

          {/* Hours + map */}
          <div className="space-y-8 lg:col-span-2">
            <Reveal delay={120}>
              <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-md">
                <h2 className="flex items-center gap-2.5 font-display text-base font-bold text-navy-950">
                  <Icon name="clock" className="h-5 w-5 text-teal-600" />
                  Office hours
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {siteData.hours.map((h) => (
                    <li
                      key={h.days}
                      className="flex items-center justify-between gap-4 border-b border-navy-100/70 pb-2.5 text-sm last:border-0 last:pb-0"
                    >
                      <span className="text-navy-800/80">{h.days}</span>
                      <span
                        className={`font-bold ${
                          h.time === 'Closed' ? 'text-gold-600' : 'text-navy-950'
                        }`}
                      >
                        {h.time}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-md">
                <h2 className="px-6 pt-5 font-display text-base font-bold text-navy-950">
                  Find us on the map
                </h2>
                <div className="relative mt-4 aspect-[4/3] w-full">
                  <iframe
                    src={mapSrc}
                    title={`Google Map showing ${siteData.address.full}`}
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0 h-full w-full border-0"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
