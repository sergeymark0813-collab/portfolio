import { Fragment } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Word-by-word masked text reveal (the Awwwards / Linear headline effect).
 * Each word rises out of an overflow-hidden box. Real space text nodes sit
 * between the words so selection, copy-paste and crawlers still see a
 * normal sentence — and `aria-label` gives screen readers one clean string.
 */
export default function TextReveal({
  text,
  as = 'h2',
  className = '',
  wordClassName = '',
  delay = 0,
  stagger = 0.055,
  once = true,
  ...rest
}) {
  const reduced = useReducedMotion();
  const Tag = motion[as] ?? motion.h2;
  const words = String(text).split(' ');

  if (reduced) {
    const Plain = as;
    return (
      <Plain className={className} {...rest}>
        {text}
      </Plain>
    );
  }

  return (
    <Tag
      className={className}
      aria-label={text}
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: '-60px' }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
      {...rest}
    >
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span
            aria-hidden="true"
            className="inline-block overflow-hidden align-bottom pb-[0.14em]"
          >
            <motion.span
              className={`inline-block ${wordClassName}`}
              variants={{
                hidden: { y: '110%', opacity: 0 },
                show: {
                  y: '0%',
                  opacity: 1,
                  transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
                },
              }}
            >
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </Tag>
  );
}
