import Reveal from './Reveal';
import TextReveal from './TextReveal';

/**
 * Shared section header: eyebrow chip, masked headline, supporting line.
 */
export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = 'center',
  id,
  className = '',
}) {
  const alignment =
    align === 'left'
      ? 'items-start text-left'
      : 'items-center text-center mx-auto';

  return (
    <div className={`flex max-w-3xl flex-col gap-5 ${alignment} ${className}`}>
      {eyebrow && (
        <Reveal>
          <span
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5
                       text-xs font-medium tracking-[0.18em] text-muted uppercase"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-accent to-accent-2" />
            {eyebrow}
          </span>
        </Reveal>
      )}

      <TextReveal
        id={id}
        as="h2"
        text={title}
        className="text-4xl leading-[1.1] font-semibold tracking-[-0.03em] text-balance
                   sm:text-5xl lg:text-[3.4rem]"
      />

      {highlight && (
        <TextReveal
          as="p"
          text={highlight}
          delay={0.1}
          className="-mt-3 text-4xl leading-[1.1] font-semibold tracking-[-0.03em]
                     text-gradient-accent sm:text-5xl lg:text-[3.4rem]"
        />
      )}

      {description && (
        <Reveal delay={0.15}>
          <p className="max-w-2xl text-base leading-relaxed text-muted text-pretty md:text-lg">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
