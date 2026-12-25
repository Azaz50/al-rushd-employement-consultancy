// Navbar.jsx — sticky header with glass effect, active-link highlighting,
// and an accessible mobile hamburger menu (aria-expanded / aria-controls).

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Logo from './Logo';
import Icon from './Icon';
import { navLinks, siteData } from '../data/site';

export default function Navbar() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Track scroll for the glass background switch
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu on route change
  useEffect(() => {
    const handleRoute = () => setOpen(false);
    router.events.on('routeChangeComplete', handleRoute);
    return () => router.events.off('routeChangeComplete', handleRoute);
  }, [router]);

  // Close on Escape and lock body scroll while open
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const toggle = useCallback(() => setOpen((v) => !v), []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'bg-navy-950/85 shadow-lg shadow-navy-950/20 backdrop-blur-lg'
          : 'bg-gradient-to-b from-navy-950/80 to-transparent'
      }`}
    >
      <nav
        className="container-site flex h-[72px] items-center justify-between"
        role="navigation"
        aria-label="Main navigation"
      >
        <Logo />

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active = router.pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`nav-link px-3.5 ${active ? 'nav-active' : ''}`}
                  {...(active ? { 'aria-current': 'page' } : {})}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
          <li className="ml-3">
            <a href={siteData.whatsapp.waLink} target="_blank" rel="noopener noreferrer" className="btn-gold !px-5 !py-2.5 !text-xs">
              Submit Your CV
            </a>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={toggle}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="flex h-11 w-11 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10 lg:hidden"
        >
          <Icon name={open ? 'close' : 'menu'} className="h-6 w-6" />
        </button>
      </nav>

      {/* Mobile dropdown */}
      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-white/10 bg-navy-950/95 backdrop-blur-xl transition-[max-height] duration-300 ease-out lg:hidden ${
          open ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="container-site flex flex-col gap-1 py-4">
          {navLinks.map((link) => {
            const active = router.pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                    active
                      ? 'bg-white/10 text-white'
                      : 'text-navy-100/80 hover:bg-white/5 hover:text-white'
                  }`}
                  {...(active ? { 'aria-current': 'page' } : {})}
                >
                  {link.label}
                  <Icon name="arrowRight" className="h-4 w-4 opacity-60" />
                </Link>
              </li>
            );
          })}
          <li className="mt-2 px-2">
            <a
              href={siteData.whatsapp.waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold w-full !py-3"
            >
              <Icon name="whatsapp" className="h-5 w-5" />
              Submit Your CV
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
