// ServiceCard.jsx — icon card for a recruitment focus area, listing the
// roles placed in that category. Subtle hover lift + glow.

import Icon from './Icon';

export default function ServiceCard({ service, dark = false }) {
  return (
    <article
      className={`card-hover group relative overflow-hidden rounded-2xl p-7 ${
        dark
          ? 'glass-dark hover:border-teal-400/40'
          : 'border border-navy-100 bg-white shadow-md hover:border-teal-500/40 hover:shadow-glow'
      }`}
    >
      {/* accent glow on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-teal-500/10 blur-2xl transition-opacity duration-300 group-hover:opacity-100 sm:opacity-0"
      />
      <span
        className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 ${
          dark ? 'bg-teal-500/15 text-teal-400' : 'bg-teal-500/10 text-teal-600'
        }`}
      >
        <Icon name={service.icon} className="h-7 w-7" />
      </span>
      <h3 className={`mt-5 font-display text-xl font-bold ${dark ? 'text-white' : 'text-navy-950'}`}>
        {service.title}
      </h3>
      <p className={`mt-2.5 text-sm leading-relaxed ${dark ? 'text-navy-100/75' : 'text-navy-800/75'}`}>
        {service.description}
      </p>
      <ul className={`mt-5 flex flex-wrap gap-2 ${dark ? '' : ''}`} aria-label={`Roles under ${service.title}`}>
        {service.roles.map((role) => (
          <li
            key={role}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
              dark
                ? 'bg-white/10 text-navy-100'
                : 'bg-navy-50 text-navy-800'
            }`}
          >
            {role}
          </li>
        ))}
      </ul>
    </article>
  );
}
