// Privacy Policy page (/privacy) — how candidate information is handled,
// written strictly around the site's REAL functionality: a static website
// with no backend/database, an enquiry form that opens a prefilled WhatsApp
// message, phone contact, a Google Maps embed and outbound links to
// WhatsApp / Instagram / YouTube. No data practices, certifications or
// compliance claims are invented. Drafted with India's Digital Personal
// Data Protection Act, 2023 (DPDP Act) in mind as the applicable framework.

import Link from 'next/link';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import CtaBand from '../components/CtaBand';
import { siteData } from '../data/site';

const LAST_UPDATED = '25 December 2026';

function Section({ id, title, children }) {
  return (
    <Reveal as="div" className="scroll-mt-28">
      <h2
        id={id}
        className="font-display text-2xl font-bold text-navy-950 sm:text-3xl"
      >
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-navy-800/85">{children}</div>
    </Reveal>
  );
}

function Bullets({ items }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Privacy() {
  return (
    <>
      <Seo
        titleFull="Privacy Policy | Al Rushd Employment & Consultancy"
        description="How Al Rushd Employment & Consultancy collects, uses and protects candidate information shared through our website, WhatsApp, phone calls and office visits."
        path="/privacy"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy' },
        ]}
      />
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        breadcrumbLabel="Privacy Policy"
        lead="How we handle your information — written in plain language, accurate to how this website actually works."
      />

      <div className="container-site py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_260px]">
          {/* Body */}
          <div className="max-w-3xl space-y-12">
            <Reveal>
              <p className="rounded-2xl bg-navy-50 px-5 py-4 text-sm leading-relaxed text-navy-700/85">
                <span className="font-bold text-navy-950">Last updated: {LAST_UPDATED}.</span> This
                policy applies to this website and the contact channels it links
                to. If anything here is unclear, please contact us before
                sharing information with us.
              </p>
            </Reveal>

            <Section id="who-we-are" title="1. Who we are & what this covers">
              <p>
                Al Rushd Employment &amp; Consultancy is an overseas job
                placement and recruitment consultancy based in Barrackpore,
                West Bengal. This policy explains what personal information we
                receive through this website and the contact channels it offers
                (enquiry form, phone, WhatsApp, office visits), what we do with
                it, and the choices you have. It is written with India&apos;s
                Digital Personal Data Protection Act, 2023 in mind, to the
                extent it applies to our activities.
              </p>
              <p>
                We are a recruitment consultancy — we are not a government body,
                an employer, or a visa-issuing authority, and we do not make
                hiring decisions.
              </p>
            </Section>

            <Section id="what-we-collect" title="2. Information we receive">
              <p>
                This website itself is a static website — it has no candidate
                accounts, no file uploads and no database. Information reaches
                us only through the channels you choose to use:
              </p>
              <Bullets
                items={[
                  'Enquiry form: the name, phone number, role interest and message you type. Submitting the form simply opens WhatsApp with that message prefilled — the website does not store it.',
                  'WhatsApp: your phone number, profile name and whatever you choose to send us (e.g. your CV, experience details, preferred country).',
                  'Phone calls: your number and the details you choose to share during the call.',
                  'Office visits / counselling: documents and details you choose to bring or share (e.g. CV, passport-related information) for guidance and application purposes.',
                  'Website interactions: like virtually all websites, our hosting infrastructure may process standard technical logs (such as IP address and pages visited) for security and reliability. We do not use them to identify you or build profiles.',
                ]}
              />
              <p>
                Please do not send sensitive information (full ID numbers,
                financial details, certificates) unless we specifically ask for
                it at a documentation stage of your application.
              </p>
            </Section>

            <Section id="how-we-use" title="3. How we use candidate information">
              <p>We use the information you share with us to:</p>
              <Bullets
                items={[
                  'Respond to your enquiry and answer your questions;',
                  'Assess whether your profile matches current employer requirements;',
                  'Contact you about relevant openings, interviews and next steps;',
                  'Guide you through documentation (e.g. employment visa paperwork) for processes you have asked us to help with;',
                  'Keep a record of our communication so we can support you consistently.',
                ]}
              />
              <p>
                We do not use your details for automated decision-making or
                profiling, and we do not send bulk marketing messages. If you
                ask us to stop contacting you, we will.
              </p>
            </Section>

            <Section id="sharing" title="4. Sharing & third parties">
              <p>
                We do not sell your personal information, ever. We share it only
                in these situations:
              </p>
              <Bullets
                items={[
                  'Prospective employers: as part of a recruitment process, your details (e.g. CV) are shared with the relevant employer so they can consider your application. This is discussed with you during counselling before your profile is submitted.',
                  'Process partners: where you ask us to help with a step (such as visa or travel documentation), your details may be shared with the parties involved in that process.',
                  'Legal requirements: if we are legally required to disclose information, we will comply.',
                ]}
              />
              <p>
                When you interact with external services from this website —
                WhatsApp (Meta), Instagram (Meta), YouTube (Google), or the
                Google Maps embed on our Contact page — those services receive
                data under their own privacy policies. We have embedded the map
                and linked our official profiles for your convenience only.
              </p>
            </Section>

            <Section id="storage-security-retention" title="5. Storage, security & retention">
              <p>
                Because the website is static, candidate information does not
                accumulate on this website. Enquiries live in our WhatsApp
                business chats, call logs and office records, which are
                accessible only to our team. WhatsApp messages are protected by
                WhatsApp&apos;s encryption in transit; no internet transmission
                or storage method can be guaranteed 100% secure, so please share
                only what is needed.
              </p>
              <p>
                We keep candidate information only as long as needed to support
                your enquiry or application and any resulting recruitment
                process, or as required by law. After that, we delete it from
                our records.
              </p>
            </Section>

            <Section id="cookies" title="6. Cookies & analytics">
              <p>
                This website itself sets no advertising or tracking cookies and
                runs no analytics by default. If we ever add analytics, we will
                update this page before doing so.
              </p>
              <p>
                Note that external sites and services you reach from here (such
                as WhatsApp, Instagram, YouTube and Google Maps) may use their
                own cookies under their own policies. Your browser and those
                platforms control that behaviour.
              </p>
            </Section>

            <Section id="external-links" title="7. External links & social media">
              <p>
                Our pages link to our official WhatsApp, Instagram and YouTube
                profiles, and to Google Maps directions. When you follow those
                links you leave this website and are governed by that
                platform&apos;s terms and privacy policy. We only link to
                accounts we operate, but we cannot control the content those
                platforms show around it.
              </p>
            </Section>

            <Section id="your-rights" title="8. Your rights & choices">
              <p>You can, at any time, ask us to:</p>
              <Bullets
                items={[
                  'Confirm what information of yours we currently hold;',
                  'Correct anything inaccurate;',
                  'Delete your information from our records;',
                  'Withdraw a consent you earlier gave (e.g. stop sharing your profile with employers) or stop contacting you.',
                ]}
              />
              <p>
                Just message us on WhatsApp or call the numbers below — we will
                respond within a reasonable time. Depending on the request and
                any legal obligations (for example records tied to a completed
                placement), we may not be able to delete everything immediately,
                and we will explain why.
              </p>
            </Section>

            <Section id="children" title="9. Young applicants">
              <p>
                Our services are directed at adult job seekers. We do not
                knowingly collect information from children; if we learn that a
                child&apos;s information has reached us, we will delete it.
              </p>
            </Section>

            <Section id="disclaimer" title="10. Important disclaimer">
              <p>
                Al Rushd Employment &amp; Consultancy does not guarantee any job
                placement, salary or visa. All hiring decisions are made by
                employers and are subject to government approvals. Candidates
                should verify offers directly with the employer or Embassy.
                Beware of imposters: always confirm you are speaking with our
                official numbers — {siteData.phones.map((p) => p.number).join(' / ')} —
                and never pay anyone who &quot;guarantees&quot; a job or visa.
              </p>
            </Section>

            <Section id="updates" title="11. Updates to this policy">
              <p>
                If our practices or this website change, we will update this
                page and the &quot;Last updated&quot; date above. Significant
                changes will be highlighted on the website.
              </p>
            </Section>

            <Section id="contact" title="12. Contact us about privacy">
              <p>
                For any privacy question or request, reach us on WhatsApp at{' '}
                <a
                  href={siteData.whatsapp.waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-teal-700 underline underline-offset-2 transition-colors hover:text-teal-600"
                >
                  {siteData.whatsapp.number}
                </a>
                , by phone, or in person:
              </p>
              <address className="not-italic">
                <p className="font-bold text-navy-950">{siteData.name}</p>
                <p>
                  {siteData.address.line1},<br />
                  {siteData.address.line2}
                </p>
                <p>
                  Phone:{' '}
                  {siteData.phones.map((p, i) => (
                    <span key={p.tel}>
                      <a
                        href={`tel:${p.tel}`}
                        className="font-bold text-teal-700 underline underline-offset-2 transition-colors hover:text-teal-600"
                      >
                        {p.number}
                      </a>
                      {i < siteData.phones.length - 1 ? ' / ' : ''}
                    </span>
                  ))}
                </p>
                <p>Office hours: {siteData.hours.map((h) => `${h.days} ${h.time}`).join('; ')}.</p>
              </address>
            </Section>
          </div>

          {/* Sidebar — quick links */}
          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <Reveal delay={100}>
              <nav
                aria-label="Privacy policy sections"
                className="rounded-2xl border border-navy-100 bg-white p-6 shadow-md"
              >
                <h2 className="font-display text-sm font-bold uppercase tracking-[0.15em] text-navy-950">
                  On this page
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {[
                    ['Who we are & what this covers', 'who-we-are'],
                    ['Information we receive', 'what-we-collect'],
                    ['How we use it', 'how-we-use'],
                    ['Sharing & third parties', 'sharing'],
                    ['Storage, security & retention', 'storage-security-retention'],
                    ['Cookies & analytics', 'cookies'],
                    ['External links & social media', 'external-links'],
                    ['Your rights & choices', 'your-rights'],
                    ['Young applicants', 'children'],
                    ['Important disclaimer', 'disclaimer'],
                    ['Updates to this policy', 'updates'],
                    ['Contact us about privacy', 'contact'],
                  ].map(([label, id]) => (
                    <li key={id}>
                      <a
                        href={`#${id}`}
                        className="group inline-flex items-center gap-2 text-navy-800/80 transition-colors hover:text-teal-700"
                      >
                        <span className="h-px w-3 bg-teal-500/50 transition-all duration-300 group-hover:w-5" />
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </Reveal>
            <Reveal delay={180}>
              <div className="rounded-2xl border border-teal-500/30 bg-teal-500/5 p-6">
                <p className="text-sm leading-relaxed text-navy-800/85">
                  Questions about how your details are handled? Ask us directly.
                </p>
                <a
                  href={siteData.whatsapp.waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-4"
                >
                  <Icon name="whatsapp" className="h-5 w-5" />
                  Ask on WhatsApp
                </a>
              </div>
            </Reveal>
          </aside>
        </div>
      </div>

      {/* CTA */}
      <section className="pb-20 lg:pb-24" aria-label="Contact call to action">
        <CtaBand
          title="Ready to explore overseas opportunities?"
          text="Send us your details or visit our Barrackpore office — we'll guide you honestly through every step."
        />
      </section>

      {/* Back link for accessibility / SEO crawl depth */}
      <div className="pb-10 text-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-teal-700 transition-all duration-300 hover:gap-3.5 hover:text-teal-600"
        >
          <Icon name="arrowRight" className="h-4 w-4 rotate-180" />
          Back to homepage
        </Link>
      </div>
    </>
  );
}
