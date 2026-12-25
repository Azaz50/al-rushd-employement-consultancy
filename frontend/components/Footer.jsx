// Footer.jsx — contact info, sitemap, social links and the mandatory
// placement/visa disclaimer. External links open in a new tab safely.

import Link from 'next/link';
import Icon from './Icon';
import { LogoMark } from './Logo';
import { siteData, navLinks } from '../data/site';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-navy-100">
      {/* Main footer grid */}
      <div className="container-site grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:py-16">
        {/* Brand + about */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <LogoMark className="h-11 w-11" />
            <div>
              <p className="font-display text-lg font-bold text-white">
                Al <span className="text-gradient-gold">Rushd</span>
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-navy-300">
                Employment &amp; Consultancy
              </p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-navy-200/80">
            Overseas job placement &amp; recruitment agency in Barrackpore, West
            Bengal — serving freshers and experienced candidates for Gulf &amp;
            European roles.
          </p>
          <div className="flex items-center gap-3 pt-1">
            <a
              href={siteData.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Al Rushd on Instagram (opens in new tab)"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-navy-100 transition-all duration-300 hover:border-teal-400 hover:bg-teal-500/10 hover:text-teal-400"
            >
              <Icon name="instagram" className="h-5 w-5" />
            </a>
            <a
              href={siteData.whatsapp.waLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Al Rushd on WhatsApp (opens in new tab)"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-navy-100 transition-all duration-300 hover:border-teal-400 hover:bg-teal-500/10 hover:text-teal-400"
            >
              <Icon name="whatsapp" className="h-5 w-5" />
            </a>
            <a
              href={siteData.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Al Rushd on YouTube (opens in new tab)"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-navy-100 transition-all duration-300 hover:border-teal-400 hover:bg-teal-500/10 hover:text-teal-400"
            >
              <Icon name="youtube" className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Quick links */}
        <nav aria-label="Footer sitemap">
          <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.15em] text-white">
            Quick Links
          </h3>
          <ul className="space-y-2.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group inline-flex items-center gap-2 text-sm text-navy-200/80 transition-colors hover:text-teal-400"
                >
                  <span className="h-px w-3 bg-teal-500/60 transition-all duration-300 group-hover:w-5" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.15em] text-white">
            Contact
          </h3>
          <ul className="space-y-3 text-sm text-navy-200/80">
            <li className="flex gap-3">
              <Icon name="mapPin" className="mt-0.5 h-5 w-5 shrink-0 text-teal-400" />
              <span>
                {siteData.address.line1},<br />
                {siteData.address.line2}
              </span>
            </li>
            {siteData.phones.map((p) => (
              <li key={p.tel} className="flex gap-3">
                <Icon name="phone" className="h-5 w-5 shrink-0 text-teal-400" />
                <a href={`tel:${p.tel}`} className="transition-colors hover:text-teal-400">
                  {p.number}
                </a>
              </li>
            ))}
            <li className="flex gap-3">
              <Icon name="whatsapp" className="h-5 w-5 shrink-0 text-teal-400" />
              <span>
                WhatsApp:{' '}
                <a
                  href={siteData.whatsapp.waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-teal-400"
                >
                  {siteData.whatsapp.number}
                </a>
              </span>
            </li>
          </ul>
        </div>

        {/* Hours */}
        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.15em] text-white">
            Office Hours
          </h3>
          <ul className="space-y-2.5 text-sm text-navy-200/80">
            {siteData.hours.map((h) => (
              <li key={h.days} className="flex items-center justify-between gap-4 border-b border-white/5 pb-2.5 last:border-0">
                <span>{h.days}</span>
                <span className={h.time === 'Closed' ? 'font-semibold text-gold-400' : 'font-semibold text-white'}>
                  {h.time}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="border-t border-white/10">
        <div className="container-site flex gap-3 py-5">
          <Icon name="alert" className="h-5 w-5 shrink-0 text-gold-400" />
          <p className="text-xs leading-relaxed text-navy-200/70">
            <span className="font-bold text-gold-400">Disclaimer: </span>
            {siteData.disclaimer}
          </p>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col items-center justify-between gap-2 py-5 text-xs text-navy-300/70 sm:flex-row">
          <p>© {year} {siteData.name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link
              href="/privacy"
              className="font-semibold text-navy-300/90 transition-colors hover:text-teal-400"
            >
              Privacy Policy
            </Link>
            <span aria-hidden="true" className="h-3 w-px bg-white/15" />
            <p>Barrackpore, West Bengal, India</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
