// Logo — uses the official brand emblem (from the uploaded artwork) plus a
// styled wordmark. The emblem works on light & dark surfaces; the full
// lockup (with navy lettering) is used on light cards elsewhere.

import Link from 'next/link';
import Image from 'next/image';

export function LogoMark({ className = 'h-10 w-10' }) {
  return (
    <Image
      src="/images/logo-emblem.png"
      alt="Al Rushd emblem"
      width={60}
      height={76}
      priority
      className={`${className} object-contain transition-transform duration-300 group-hover:rotate-[12deg] group-hover:scale-105`}
    />
  );
}

export default function Logo({ dark = false }) {
  return (
    <Link
      href="/"
      className="group flex items-center gap-3 rounded-lg"
      aria-label="Al Rushd Employment & Consultancy — Home"
    >
      <LogoMark className="h-11 w-9" />
      <span className="leading-tight">
        <span
          className={`block font-display text-lg font-bold tracking-wide ${
            dark ? 'text-navy-950' : 'text-white'
          }`}
        >
          Al <span className="text-gradient-gold">Rushd</span>
        </span>
        <span
          className={`block text-[10px] font-semibold uppercase tracking-[0.18em] ${
            dark ? 'text-navy-700' : 'text-navy-200/80'
          }`}
        >
          Employment &amp; Consultancy
        </span>
      </span>
    </Link>
  );
}
