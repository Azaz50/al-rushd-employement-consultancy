// CompanyWall.jsx — "We have provided placement in the following
// companies / sectors" tiles. Tiles are hover-animated; icons and
// locations come from data/site.js.

import Reveal from './Reveal';
import Icon from './Icon';
import { placementSectors } from '../data/site';

export default function CompanyWall() {
  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {placementSectors.map((sector, i) => (
          <Reveal key={sector.title} delay={(i % 3) * 80}>
            <div className="group relative flex h-full items-center gap-4 overflow-hidden rounded-2xl border border-navy-100 bg-white p-5 shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-teal-500/40 hover:shadow-glow">
              {/* hover accent bar */}
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-gradient-to-b from-teal-500 to-gold-400 transition-transform duration-300 group-hover:scale-y-100"
              />
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-teal-500/10 text-teal-600 transition-all duration-300 group-hover:scale-110 group-hover:bg-navy-950 group-hover:text-gold-400">
                <Icon name={sector.icon} className="h-7 w-7" />
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-base font-bold leading-snug text-navy-950">
                  {sector.title}
                </h3>
                <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-navy-700/75">
                  <Icon name="mapPin" className="h-3.5 w-3.5 text-teal-600" />
                  {sector.location}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mx-auto mt-8 max-w-3xl">
        <p className="rounded-2xl bg-navy-50 px-5 py-4 text-xs leading-relaxed text-navy-700/80">
          Sector list reflects employers advertised on our official Instagram
          (@al_rushd_overseas_jobs). Specific client names and terms are shared
          with candidates during counselling — verify every offer directly with
          the employer.
        </p>
      </Reveal>
    </>
  );
}
