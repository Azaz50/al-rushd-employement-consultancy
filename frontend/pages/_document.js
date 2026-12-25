import { Html, Head, Main, NextScript } from 'next/document';
import { siteData } from '../data/site';

// Site-wide JSON-LD — EmploymentAgency (a LocalBusiness subtype) with the
// agency's public business facts only: name, address, phones, opening
// hours, service areas and official profiles. No invented ratings,
// coordinates or registration details.
const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'EmploymentAgency',
  '@id': `${siteData.url}/#organization`,
  name: siteData.name,
  url: siteData.url,
  description: siteData.description,
  logo: `${siteData.url}/images/logo-emblem.png`,
  image: `${siteData.url}/images/og-image.jpg`,
  telephone: siteData.phones[0].tel,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '2nd Floor, Shri Shri Guru Maa Complex, 45/41',
    addressLocality: 'Barrackpore',
    addressRegion: 'West Bengal',
    postalCode: '700120',
    addressCountry: 'IN',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Saturday'],
      opens: '10:00',
      closes: '18:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Friday',
      opens: '14:00',
      closes: '18:00',
    },
  ],
  areaServed: [
    'Barrackpore',
    'Kolkata',
    'West Bengal',
    'India',
    'United Arab Emirates',
    'Qatar',
    'Oman',
    'Kuwait',
    'Saudi Arabia',
    'Bahrain',
  ],
  sameAs: [siteData.instagram, siteData.youtube],
};

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* Preload the two self-hosted variable fonts for faster first paint */}
        <link
          rel="preload"
          href="/fonts/manrope-var.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/sora-var.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />

        {/* Google Search Console verification — set NEXT_PUBLIC_GSC_VERIFICATION
            at build time (e.g. in .env.production) with the <meta> value that
            Search Console's "HTML tag" method provides. Alternatively drop the
            verification HTML file into public/. */}
        {process.env.NEXT_PUBLIC_GSC_VERIFICATION && (
          <meta
            name="google-site-verification"
            content={process.env.NEXT_PUBLIC_GSC_VERIFICATION}
          />
        )}

        {/* Structured data: EmploymentAgency / LocalBusiness */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
