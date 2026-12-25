// Clients page (/clients) — placement sectors/companies, client interview
// records, reviews & ratings, YouTube channel and the countries carousel.
// Inspired by the reference (altareeq.in) client page.

import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import CompanyWall from '../components/CompanyWall';
import InterviewRecords from '../components/InterviewRecords';
import ReviewsSection from '../components/ReviewsSection';
import YouTubeSection from '../components/YouTubeSection';
import CountryCarousel from '../components/CountryCarousel';
import CtaBand from '../components/CtaBand';
import { countrySlides } from '../data/site';

export default function Clients() {
  return (
    <>
      <Seo
        titleFull="Placements, Client Interviews & Reviews | Al Rushd"
        description="Employers we have provided placement with across the UAE, Qatar, Oman, Kuwait & Saudi Arabia — client interview records and candidate reviews & ratings."
        path="/clients"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Clients', path: '/clients' },
        ]}
      />
      <PageHero
        eyebrow="Our clients"
        title="Placements, client interviews & reviews"
        lead="A transparent look at the employers we work with, the interviews we organise and what candidates say about our process."
      />

      {/* Placement companies / sectors */}
      <section className="py-20 lg:py-24" aria-labelledby="companies">
        <div className="container-site">
          <SectionHeading
            eyebrow="Placement record"
            title="We have provided placement in the following companies"
            lead="Recent openings handled by our team span these employer sectors across the Gulf — from Dubai hypermarkets to five-star hotels in Qatar and Oman."
          />
          <div className="mt-12">
            <CompanyWall />
          </div>
        </div>
      </section>

      {/* Client interview records (light gray band) */}
      <section className="bg-navy-50 py-20 lg:py-24" aria-labelledby="interviews">
        <div className="container-site">
          <SectionHeading
            eyebrow="Client interviews"
            title="Client interview records"
            lead="We organise client interviews so you can meet employers face to face — often held at hotel venues in Kolkata, and at our Barrackpore office for select drives."
          />
          <div className="mt-12">
            <InterviewRecords />
          </div>
        </div>
      </section>

      {/* Reviews & ratings (dark) */}
      <section className="relative overflow-hidden bg-navy-950 py-20 lg:py-24" aria-labelledby="reviews">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-hero-radial" />
        <div className="container-site relative">
          <SectionHeading
            dark
            eyebrow="Reviews & ratings"
            title="What candidates say about us"
            lead="Honest feedback from candidates guided through our process. Verified reviews will be added as they are collected."
          />
          <div className="mt-12">
            <ReviewsSection dark />
          </div>
        </div>
      </section>

      {/* YouTube */}
      <section className="bg-navy-50 py-20 lg:py-24" aria-labelledby="youtube">
        <div className="container-site">
          <SectionHeading
            eyebrow="YouTube"
            title="Video updates & interview preparation"
            lead="Our official YouTube channel hosts interview tips, client interviews and success stories."
          />
          <div className="mt-12">
            <YouTubeSection />
          </div>
        </div>
      </section>

      {/* Countries carousel */}
      <section className="py-20 lg:py-24" aria-labelledby="countries">
        <div className="container-site">
          <SectionHeading
            eyebrow="Where we place"
            title="We provide placement in the following countries"
            lead="Six GCC states in our core network, with select placements across Europe."
          />
          <div className="mt-12">
            <CountryCarousel slides={countrySlides} />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20 lg:pb-24" aria-label="Contact call to action">
        <CtaBand
          title="Want to be our next success story?"
          text="Send your CV or visit the Barrackpore office — our team will match your profile with current client requirements."
        />
      </section>
    </>
  );
}
