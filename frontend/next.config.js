/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Static export: `next build` produces a fully static site in ./out
  // that can be hosted on any static host (Vercel, Netlify, cPanel, S3…)
  // with no Node server. All pages are prerendered with their SEO tags.
  output: 'export',
  images: {
    // next/image optimization requires a server; for static export the
    // source images are shipped pre-sized (generated at 32-multiple
    // dimensions, WebP-friendly JPG) and served as-is.
    unoptimized: true,
  },
};

module.exports = nextConfig;
