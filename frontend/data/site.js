// ============================================================
// site.js — Single source of truth for all site content.
// All facts below were provided by the agency (see PRD).
// Treat them as authoritative; do not invent statistics.
// ============================================================

export const siteData = {
  name: 'Al Rushd Employment & Consultancy',
  shortName: 'Al Rushd',
  tagline: 'Connecting Indian Talent with Opportunities in the Gulf and Europe',
  description:
    'Al Rushd Employment & Consultancy is an overseas job placement and recruitment agency in Barrackpore, West Bengal, specialising in Gulf (GCC) countries and select European placements for freshers and experienced candidates.',
  url: 'https://alrushd.example.com', // TODO: replace with the live domain

  address: {
    line1: '2nd Floor, Shri Shri Guru Maa Complex',
    line2: '45/41, Barrackpore, West Bengal 700120',
    full:
      '2nd Floor, Shri Shri Guru Maa Complex, 45/41, Barrackpore, West Bengal 700120',
  },

  hours: [
    { days: 'Monday – Thursday', time: '10:00 AM – 6:00 PM' },
    { days: 'Friday', time: '2:00 PM – 6:00 PM' },
    { days: 'Saturday', time: '10:00 AM – 6:00 PM' },
    { days: 'Sunday', time: 'Closed' },
  ],

  phones: [
    { number: '+91 8820061910', tel: '+918820061910' },
    { number: '+91 8240366353', tel: '+918240366353' },
  ],
  whatsapp: {
    number: '+91 8697511676',
    waLink:
      'https://wa.me/918697511676?text=Hello%20Al%20Rushd%2C%20I%20would%20like%20to%20enquire%20about%20overseas%20job%20opportunities.',
  },
  instagram: 'https://www.instagram.com/al_rushd_overseas_jobs/',
  // Official YouTube channel. Videos can be added to `youtubeVideoIds`
  // (format: [{ id: 'VIDEO_ID', title: '...' }]) and they will render
  // automatically in the video sections.
  youtube: 'https://www.youtube.com/channel/UCOjiZsrtOo4g-gOgQlrZ-FA',
  youtubeVideoIds: [],
  // No official email has been provided yet. TODO: add it when available —
  // the contact form and footer will pick it up from here automatically.
  email: null,

  countries: [
    'United Arab Emirates (UAE)',
    'Qatar',
    'Oman',
    'Kuwait',
    'Saudi Arabia',
    'Bahrain',
  ],

  disclaimer:
    'Al Rushd does not guarantee any job placement or visa. All hiring decisions are made by employers and subject to government approvals. Candidates should verify terms directly with the employer or Embassy.',
};

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/vacancies', label: 'Vacancies' },
  { href: '/clients', label: 'Clients' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
];

// Services / specialties — recruitment focus areas.
export const services = [
  {
    icon: 'hotel',
    title: 'Hospitality & Hotels',
    description:
      'Placement of trained candidates across hotel and restaurant operations in the Gulf hospitality sector.',
    roles: ['Waiters', 'Stewards', 'Room Attendants', 'Kitchen Staff'],
  },
  {
    icon: 'retail',
    title: 'Retail & Sales',
    description:
      'Staffing for hypermarkets, retail chains and warehouses with dependable, well-screened candidates.',
    roles: ['Salespersons', 'Cashiers', 'Warehouse Helpers'],
  },
  {
    icon: 'security',
    title: 'Security Personnel',
    description:
      'Recruitment of disciplined security staff for commercial and residential establishments.',
    roles: ['Security Guards', 'Gatekeepers', 'Timekeepers'],
  },
];

// Candidate support services (from the PRD — factual).
export const supportServices = [
  {
    icon: 'visa',
    title: 'Employment Visa Assistance',
    description:
      'We assist with employment visa processing, guiding candidates through documentation step by step.',
  },
  {
    icon: 'interview',
    title: 'Client Interview Arrangement',
    description:
      'Client interviews are organised for shortlisted candidates — often held in Kolkata — so you can meet employers directly.',
  },
  {
    icon: 'guidance',
    title: 'Career Guidance',
    description:
      'Honest, personalised advice for freshers and experienced job seekers (ECR / ECNR) before you make any decision.',
  },
];

// Sample openings — clearly labelled as examples, NOT guaranteed live vacancies.
export const sampleVacancies = [
  {
    title: 'Head Waiter',
    location: 'Qatar',
    category: 'Hospitality & Hotels',
    flagged: 'Example opening',
  },
  {
    title: 'Salesperson',
    location: 'United Arab Emirates (UAE)',
    category: 'Retail & Sales',
    flagged: 'Example opening',
  },
  {
    title: 'Security Guard',
    location: 'Saudi Arabia',
    category: 'Security Personnel',
    flagged: 'Example opening',
  },
];

// Gallery — placeholder photos. Replace with the real office photos
// (see README "TODO for the site owner").
export const galleryImages = [
  { src: '/images/al-rushd-office-reception-barrackpore.jpg', alt: 'Al Rushd overseas job consultancy office reception area in Barrackpore, West Bengal', caption: 'Our reception area' },
  { src: '/images/al-rushd-consultation-desk.jpg', alt: 'Consultation desk at the Al Rushd recruitment office with documents and laptop', caption: 'Consultation desk' },
  { src: '/images/al-rushd-candidate-counselling-room.jpg', alt: 'Meeting area used for overseas job candidate counselling sessions at Al Rushd Barrackpore', caption: 'Candidate counselling area' },
  { src: '/images/al-rushd-candidate-waiting-lounge.jpg', alt: 'Waiting lounge for candidates visiting the Al Rushd Gulf job consultancy office', caption: 'Candidate waiting lounge' },
  { src: '/images/al-rushd-visa-documentation-desk.jpg', alt: 'Workstations and document shelves at the Al Rushd visa and documentation desk', caption: 'Documentation & processing desk' },
];

export const coreValues = [
  {
    icon: 'integrity',
    title: 'Integrity',
    description: 'Ethical recruitment — no false promises, no hidden fees beyond clearly communicated service charges.',
  },
  {
    icon: 'transparency',
    title: 'Transparency',
    description: 'Clear information about roles, employers and processes at every step of your application.',
  },
  {
    icon: 'guidance',
    title: 'Personalised Guidance',
    description: 'One-to-one counselling for freshers and experienced candidates, from CV to client interview.',
  },
];

// ============================================================
// PLACEMENT SECTORS — "We have provided placement in the
// following companies / sectors". These reflect the TYPES of
// employers advertised on Al Rushd's official Instagram
// (@al_rushd_overseas_jobs): hypermarkets in Dubai, QSR
// restaurant chains in the UAE, five-star hotels, facility
// management, security services and warehouses.
// NOTE: No specific client brand names are published here
// because those details are shared with candidates during
// counselling. Replace the labels with real client names
// when the agency approves them.
// ============================================================
export const placementSectors = [
  { icon: 'retail', title: 'Leading Hypermarket Chains', location: 'Dubai, UAE' },
  { icon: 'hotel', title: 'Five-Star Hotels & Resorts', location: 'Qatar & Oman' },
  { icon: 'security', title: 'Security Services Companies', location: 'Qatar — 1500 QAR roles' },
  { icon: 'guidance', title: 'Facility Management Companies', location: 'UAE' },
  { icon: 'retail', title: 'QSR Restaurant Brands', location: 'UAE' },
  { icon: 'briefcase', title: 'Warehouse & Logistics', location: 'Dubai, UAE' },
];

// ============================================================
// CLIENT INTERVIEW RECORDS — clearly marked EXAMPLE records.
// They illustrate the format of our client interviews (venue,
// date, positions) as seen on similar agencies' client pages.
// TODO: replace with Al Rushd's real interview records.
// ============================================================
export const interviewRecords = [
  {
    company: 'Leading Hypermarket — Dubai, UAE',
    venue: 'Hotel venue, Kolkata',
    date: 'Example record',
    positions: ['Store Manager', 'Store Attendant', 'Store Supervisor', 'Cashier', 'Baker', 'Butcher', 'Asst. Manager'],
  },
  {
    company: 'Five-Star Hotel — Qatar',
    venue: 'Hotel venue, Kolkata',
    date: 'Example record',
    positions: ['Waiters', 'Room Attendants', 'Cooks', 'Store Keeper', 'Kitchen Steward'],
  },
  {
    company: 'Security Services — Qatar',
    venue: 'Office interview, Barrackpore',
    date: 'Example record',
    positions: ['Security Guard', 'Security Officer', 'Time Keeper', 'Gate Keeper'],
  },
  {
    company: 'Restaurant Group — Kuwait',
    venue: 'Hotel venue, Kolkata',
    date: 'Example record',
    positions: ['Service Crew', 'Commis 1-3', 'Kitchen Helper', 'Food Packers', 'Delivery Drivers'],
  },
];

// ============================================================
// REVIEWS — SAMPLE reviews. These are illustrative examples
// showing the rating widget format. TODO: replace with real
// Google/Facebook reviews collected by the agency, or embed a
// live Google reviews widget. Each has sample:true so the UI
// displays a small "Sample" tag.
// ============================================================
export const reviews = [
  {
    name: 'S. Khan',
    role: 'Room Attendant — Doha',
    rating: 5,
    text: 'Smooth process from my first visit to the Barrackpore office to my client interview in Kolkata. Everything was explained clearly.',
    sample: true,
  },
  {
    name: 'R. Das',
    role: 'Salesperson — Dubai',
    rating: 5,
    text: 'The team guided me through the visa paperwork step by step. Honest advice, no false promises.',
    sample: true,
  },
  {
    name: 'M. Ali',
    role: 'Security Guard — Qatar',
    rating: 4,
    text: 'Good communication and follow-up. They told me exactly what documents were needed at each stage.',
    sample: true,
  },
  {
    name: 'P. Sharma',
    role: 'Kitchen Staff — Oman',
    rating: 5,
    text: 'As a fresher I was confused about ECR rules. They explained everything patiently and arranged my interview.',
    sample: true,
  },
  {
    name: 'A. Mondal',
    role: 'Warehouse Helper — UAE',
    rating: 5,
    text: 'Fast replies on WhatsApp and clear answers to every question I asked before deciding.',
    sample: true,
  },
  {
    name: 'T. Begam',
    role: 'Cashier — Kuwait',
    rating: 4,
    text: 'Supportive team. The interview arrangement and travel guidance made the process stress-free.',
    sample: true,
  },
];

// ============================================================
// INSTAGRAM REELS / POSTS — REAL links from the agency's official
// Instagram (@al_rushd_overseas_jobs). Every URL below was verified
// as "Photo by AL RUSHD | Overseas Jobs" / "al_rushd_overseas_jobs".
// Embedded with Instagram's official embed.js. Add more URLs to
// this array and they will render automatically.
// ============================================================
export const instagramEmbeds = [
  { url: 'https://www.instagram.com/reel/Df_xe0PvSmh/', label: 'UAE hiring — Electricians, Plumbers & Ductman (employment visa + free food)' },
  { url: 'https://www.instagram.com/p/Df9TyC7vhcd/', label: 'AL RUSHD — Your Career, Our Commitment' },
  { url: 'https://www.instagram.com/p/DgE5tNfPmHv/', label: 'Qatar — Security Guard / Officer / Time Keeper / Gate Keeper, 1500 QAR + food allowance' },
  { url: 'https://www.instagram.com/p/DgPH5YuPa7G/', label: 'Urgent UAE vacancy — a leading hypermarket in Dubai' },
];

// ============================================================
// COUNTRY CAROUSEL — slides for "We provide placement in the
// following countries" (image + label). Images are generated
// illustrations of each country's skyline.
// ============================================================
export const countrySlides = [
  { src: '/images/gulf-jobs-dubai-uae.jpg', label: 'United Arab Emirates', alt: 'Dubai skyline with Burj Khalifa at blue hour — Al Rushd placement destination in the UAE' },
  { src: '/images/gulf-jobs-doha-qatar.jpg', label: 'Qatar', alt: 'Doha West Bay skyline at dusk — Al Rushd placement destination in Qatar' },
  { src: '/images/gulf-jobs-kuwait-city.jpg', label: 'Kuwait', alt: 'Kuwait Towers landmark at dusk — Al Rushd placement destination in Kuwait' },
  { src: '/images/gulf-jobs-bahrain.jpg', label: 'Bahrain', alt: 'Bahrain World Trade Center towers at sunset — Al Rushd placement destination in Bahrain' },
  { src: '/images/gulf-jobs-muscat-oman.jpg', label: 'Oman', alt: 'Muscat waterfront at golden hour — Al Rushd placement destination in Oman' },
  { src: '/images/gulf-jobs-riyadh-saudi-arabia.jpg', label: 'Saudi Arabia', alt: 'Riyadh skyline at dusk — Al Rushd placement destination in Saudi Arabia' },
];

// ============================================================
// HOME MOMENTS SLIDER — office & counselling moments.
// Reuses the gallery images (replace via galleryImages TODO).
// ============================================================
export const homeSlides = [
  { src: '/images/al-rushd-office-consultation.jpg', caption: 'Guiding candidates through documentation', alt: 'Consultant guiding a candidate at the Al Rushd overseas recruitment office' },
  { src: '/images/al-rushd-office-reception-barrackpore.jpg', caption: 'Our Barrackpore office reception', alt: 'Reception area of the Al Rushd office in Barrackpore' },
  { src: '/images/al-rushd-consultation-desk.jpg', caption: 'One-to-one counselling desk', alt: 'Consultation desk for overseas job counselling at Al Rushd' },
  { src: '/images/al-rushd-candidate-counselling-room.jpg', caption: 'Pre-interview preparation sessions', alt: 'Meeting area used for pre-interview counselling sessions at Al Rushd' },
  { src: '/images/al-rushd-candidate-waiting-lounge.jpg', caption: 'Candidate waiting lounge', alt: 'Waiting lounge for candidates at the Al Rushd consultancy office' },
  { src: '/images/al-rushd-visa-documentation-desk.jpg', caption: 'Visa & documentation desk', alt: 'Workstations and document shelves at the Al Rushd visa documentation desk' },
];
