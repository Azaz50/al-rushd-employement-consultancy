import Head from 'next/head';
import Script from 'next/script';
import '../styles/globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';

export default function App({ Component, pageProps }) {
  // Google Analytics 4 — OPTIONAL and OFF by default. The scripts load
  // only when NEXT_PUBLIC_GA_ID is set at build time (e.g. in
  // .env.production). Until then no analytics cookies or requests exist.
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0b1526" />
        <link rel="icon" href="/images/favicon-emblem.png" type="image/png" />
        <link rel="apple-touch-icon" href="/images/favicon-emblem.png" />
      </Head>

      {/* Skip-to-content link for screen reader / keyboard users (WCAG) */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-teal-500 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-navy-950"
      >
        Skip to content
      </a>

      <Navbar />
      <main id="main-content">
        <Component {...pageProps} />
      </main>
      <Footer />
      <ScrollToTop />

      {gaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaId}', { anonymize_ip: true });
            `}
          </Script>
        </>
      )}
    </>
  );
}
