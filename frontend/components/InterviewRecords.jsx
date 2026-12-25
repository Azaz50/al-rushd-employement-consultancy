// InterviewRecords.jsx — client interview record cards (company, venue,
// positions). Records are clearly flagged EXAMPLE records until the
// agency provides real ones (same pattern as the Vacancies page).

import Reveal from './Reveal';
import Icon from './Icon';
import { interviewRecords } from '../data/site';

export default function InterviewRecords() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {interviewRecords.map((record, i) => (
        <Reveal key={record.company} delay={(i % 2) * 90}>
          <article className="group flex h-full flex-col rounded-2xl border border-navy-100 bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:border-teal-500/40 hover:shadow-glow">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-lg font-bold leading-snug text-navy-950">
                {record.company}
              </h3>
              <span className="shrink-0 rounded-full bg-navy-950 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-gold-400">
                {record.date}
              </span>
            </div>
            <p className="mt-2 flex items-center gap-2 text-xs font-semibold text-navy-700/75">
              <Icon name="mapPin" className="h-4 w-4 text-teal-600 transition-transform duration-300 group-hover:scale-125" />
              {record.venue}
            </p>
            <div className="mt-4 flex flex-wrap gap-2" aria-label="Positions interviewed">
              {record.positions.map((pos) => (
                <span
                  key={pos}
                  className="rounded-full bg-navy-50 px-3 py-1.5 text-xs font-semibold text-navy-800 transition-colors duration-200 group-hover:bg-teal-500/10"
                >
                  {pos}
                </span>
              ))}
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
