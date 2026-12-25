// SectionHeading.jsx — consistent eyebrow + animated title + lead block.
// Titles animate word-by-word (fast stagger) on scroll.

import Reveal from './Reveal';
import AnimatedText from './AnimatedText';

export default function SectionHeading({ eyebrow, title, lead, align = 'center', dark = false }) {
  const alignCls = align === 'center' ? 'text-center mx-auto' : 'text-left';
  return (
    <div className={`max-w-2xl ${alignCls}`}>
      <Reveal>
        <p className={`eyebrow ${align === 'center' ? 'justify-center' : ''} ${dark ? '!text-teal-400' : ''}`}>
          {eyebrow}
        </p>
      </Reveal>
      <AnimatedText
        as="h2"
        text={title}
        className={`mt-3 font-display text-3xl font-bold leading-tight sm:text-4xl ${
          dark ? 'text-white' : 'text-navy-950'
        }`}
      />
      {lead && (
        <Reveal delay={150}>
          <p className={`mt-4 text-base leading-relaxed ${dark ? 'text-navy-100/75' : 'text-navy-800/80'}`}>
            {lead}
          </p>
        </Reveal>
      )}
    </div>
  );
}
