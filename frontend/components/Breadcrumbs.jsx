// Breadcrumbs.jsx — simple, accessible breadcrumb trail on inner pages.
// For pages that are not in the main nav (e.g. /privacy) pass a `label`.

import Link from 'next/link';
import { useRouter } from 'next/router';
import { navLinks } from '../data/site';

export default function Breadcrumbs({ label }) {
  const router = useRouter();
  const current = label || navLinks.find((l) => l.href === router.pathname)?.label;
  if (!current || router.pathname === '/') return null;

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex items-center gap-2 text-xs font-semibold text-navy-200/70">
        <li>
          <Link href="/" className="transition-colors hover:text-teal-400">
            Home
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" className="text-teal-400">
          {current}
        </li>
      </ol>
    </nav>
  );
}
