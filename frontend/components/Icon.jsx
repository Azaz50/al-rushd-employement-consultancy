// Icon.jsx — lightweight inline SVG icon set (Heroicons-style outlines).
// No icon library dependency keeps the JS bundle small.

const base = {
  fill: 'none',
  viewBox: '0 0 24 24',
  strokeWidth: 1.8,
  stroke: 'currentColor',
  'aria-hidden': 'true',
  focusable: 'false',
};

const paths = {
  hotel: (
    <>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16M9 7h2m2 0h2M9 11h2m2 0h2M9 15h2m2 0h2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 21v-4a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v4" />
    </>
  ),
  retail: (
    <>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l3-8H5.4M7 13 5.4 5M7 13l-2 4h13" />
      <circle cx="9" cy="20" r="1.4" />
      <circle cx="17" cy="20" r="1.4" />
    </>
  ),
  security: (
    <>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7 3v5c0 4.5-3 8.6-7 10-4-1.4-7-5.5-7-10V6l7-3z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.5 12l1.8 1.8 3.4-3.6" />
    </>
  ),
  visa: (
    <>
      <path strokeLinecap="round" strokeLinejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M14 3v5h5M9 13h6M9 17h4" />
    </>
  ),
  interview: (
    <>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a8 8 0 0 1-8 8H7l-4 3V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 11.5 11 13.5l4-4.5" />
    </>
  ),
  guidance: (
    <>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21c4.97 0 9-4.03 9-9s-4.03-9-9-9-9 4.03-9 9" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21V3" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.5 15h17M5 18.5h14" />
    </>
  ),
  integrity: (
    <>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 15.4 7.2 17.9l.9-5.4L4.2 8.7l5.4-.8L12 3z" />
    </>
  ),
  transparency: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3a9 9 0 0 1 0 18" fill="currentColor" fillOpacity="0.15" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18" />
    </>
  ),
  phone: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.097l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.097-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25z" />
  ),
  mapPin: (
    <>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0z" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3.5 2" />
    </>
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </>
  ),
  whatsapp: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M12.04 3a9 9 0 0 0-7.75 13.54L3 21l4.6-1.2A9 9 0 1 0 12.04 3zm0 2a7 7 0 1 1-3.62 12.98l-.3-.18-2.77.72.74-2.7-.19-.31A7 7 0 0 1 12.04 5zm-3.1 3.4c-.18 0-.47.07-.72.34-.24.27-.92.9-.92 2.19 0 1.3.94 2.55 1.07 2.72.13.18 1.83 2.92 4.5 3.98 2.23.88 2.68.7 3.17.66.48-.04 1.57-.64 1.79-1.27.22-.62.22-1.16.16-1.27-.07-.11-.24-.18-.5-.31s-1.57-.77-1.81-.86c-.24-.09-.42-.13-.6.14-.17.27-.68.86-.83 1.04-.16.18-.31.2-.58.07-.27-.14-1.12-.42-2.14-1.32-.79-.7-1.32-1.57-1.48-1.84-.15-.27-.01-.42.12-.55.12-.13.31-.34.47-.52.16-.18.21-.31.31-.52.1-.21.05-.4-.02-.56-.07-.16-.66-1.62-.9-2.21-.24-.6-.48-.5-.66-.51l-.56-.01z" fill="currentColor" stroke="none" />
  ),
  arrowRight: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12l-7.5 7.5M21 12H3" />
  ),
  arrowUp: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12 12 4.5l7.5 7.5M12 4.5V20" />
  ),
  check: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75 10 18l9.5-11.25" />
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.6 9h16.8M3.6 15h16.8M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.5 8.5 13.7 13.7 8.5 15.5l1.8-5.2 5.2-1.8z" />
    </>
  ),
  youtube: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M22.5 6.5a2.8 2.8 0 0 0-2-2C18.9 4 12 4 12 4s-6.9 0-8.5.5a2.8 2.8 0 0 0-2 2A29 29 0 0 0 1 12a29 29 0 0 0 .5 5.5 2.8 2.8 0 0 0 2 2C5.1 20 12 20 12 20s6.9 0 8.5-.5a2.8 2.8 0 0 0 2-2 29 29 0 0 0 .5-5.5 29 29 0 0 0-.5-5.5zM9.8 15.3V8.7l5.7 3.3-5.7 3.3z" fill="currentColor" stroke="none" />
  ),
  menu: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
  ),
  close: (
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
  ),
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.25" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.5 19a5.5 5.5 0 0 1 11 0M15.5 5.2a3.25 3.25 0 0 1 0 5.6M17 13.6a5.5 5.5 0 0 1 3.5 5.4" />
    </>
  ),
  shield: (
    <>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.5 11 14.5l4.5-4.5" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7 3v5c0 4.5-3 8.6-7 10-4-1.4-7-5.5-7-10V6l7-3z" />
    </>
  ),
  alert: (
    <>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.5m0 3.5h.01" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.3 3.9 2.8 17a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
    </>
  ),
};

export default function Icon({ name, className = 'h-6 w-6' }) {
  const path = paths[name];
  if (!path) return null;
  return (
    <svg {...base} className={className}>
      {path}
    </svg>
  );
}
