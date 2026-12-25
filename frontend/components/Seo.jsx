// Seo.jsx — shared <Head> block: title, meta description, canonical URL,
// Open Graph & Twitter tags, and optional JSON-LD structured data
// (BreadcrumbList / FAQPage). One instance per page keeps metadata unique.
//
// Usage:
//   <Seo title="About Us" description="..." path="/about" />
//   <Seo titleFull="..." description="..." path="/privacy" />        // exact <title>
//   <Seo noindex ... />                                              // e.g. 404
//   <Seo breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }]} ... />
//   <Seo faq={[{ q: '…', a: '…' }]} ... />                           // must match visible FAQ text

import Head from 'next/head';
import { siteData } from '../data/site';

export default function Seo({
  title,
  titleFull,
  description,
  path = '',
  noindex = false,
  faq,
  breadcrumbs,
}) {
  const fullTitle =
    titleFull ||
    (title
      ? `${title} | ${siteData.shortName} Employment & Consultancy`
      : `${siteData.name} — Overseas Recruitment, Barrackpore`);
  const desc = description || siteData.description;
  const canonical = `${siteData.url}${path === '/' ? '/' : path}`;
  const ogImage = `${siteData.url}/images/og-image.jpg`;
  const robots = noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large';

  const jsonLd = [];

  if (breadcrumbs && breadcrumbs.length) {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((b, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: b.name,
        item: `${siteData.url}${b.path === '/' ? '/' : b.path}`,
      })),
    });
  }

  if (faq && faq.length) {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <meta name="robots" content={robots} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={siteData.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:alt" content={`${siteData.name} — overseas Gulf job placement in Barrackpore, West Bengal`} />
      <meta property="og:locale" content="en_IN" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={ogImage} />

      <link rel="canonical" href={canonical} />

      {jsonLd.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </Head>
  );
}
