// Gallery page (/gallery) — office photos with lightbox.
// NOTE: current photos are AI-generated placeholders — the owner should
// replace public/images/office-*.jpg with real office photos (see README).

import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import GalleryGrid from '../components/GalleryGrid';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import CtaBand from '../components/CtaBand';
import { galleryImages, siteData } from '../data/site';

export default function Gallery() {
  return (
    <>
      <Seo
        titleFull="Office Gallery | Al Rushd Barrackpore"
        description="Photos of the Al Rushd office in Barrackpore, West Bengal — where candidates get counselling, documentation and visa assistance for overseas Gulf jobs, all under one roof."
        path="/gallery"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Gallery', path: '/gallery' },
        ]}
      />
      <PageHero
        eyebrow="Gallery"
        title="Inside our Barrackpore office"
        lead="A look at where we work with candidates — counselling, documentation and visa assistance all happen here."
      />

      <section className="py-16 lg:py-20" aria-labelledby="office-photos">
        <div className="container-site">
          <Reveal className="mx-auto mb-10 max-w-2xl text-center">
            <p className="eyebrow justify-center">Our office</p>
            <h2 id="office-photos" className="mt-3 font-display text-3xl font-bold text-navy-950 sm:text-4xl">
              Where candidates meet us
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-navy-800/80 sm:text-base">
              Click any photo to view it larger. Visiting is easy — we are
              located at {siteData.address.line1}, {siteData.address.line2}.
            </p>
          </Reveal>

          <GalleryGrid images={galleryImages} />

          {/* Placeholder note for the owner — visible but discreet */}
          <Reveal className="mx-auto mt-10 max-w-3xl">
            <p className="rounded-2xl bg-navy-50 px-5 py-4 text-xs leading-relaxed text-navy-700/80">
              <Icon name="alert" className="mr-1.5 inline h-4 w-4 -translate-y-px text-gold-600" />
              Note: the photographs on this page are representative placeholder
              images. Photos of the actual office premises will replace them
              shortly.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-20 lg:pb-24" aria-label="Contact call to action">
        <CtaBand
          title="Prefer to see the office in person?"
          text="Walk in during office hours — Monday to Thursday and Saturday, 10 AM to 6 PM (Friday 2 PM to 6 PM)."
        />
      </section>
    </>
  );
}
