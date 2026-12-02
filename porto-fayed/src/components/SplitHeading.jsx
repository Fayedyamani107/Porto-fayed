import { Fragment, useEffect, useRef } from 'react';
import { gsap } from '../lib/gsapSetup';

export default function SplitHeading({
  text,
  as: Tag = 'h2',
  className = '',
  wordClassName = '',
}) {
  const ref = useRef(null);
  const words = text.split(' ');

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const context = gsap.context(() => {
      const items = element.querySelectorAll('[data-split-word]');
      if (!items.length) return;

      gsap.fromTo(
        items,
        { yPercent: 130, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.045,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: element,
            start: 'top 88%',
            once: true,
          },
        },
      );
    }, element);

    return () => context.revert();
  }, []);

  return (
    <Tag ref={ref} className={`split-heading ${className}`} aria-label={text}>
      <span aria-hidden="true" className="split-heading-line">
        {words.map((word, index) => (
          <Fragment key={`${word}-${index}`}>
            <span className="split-word">
              <span data-split-word className={`split-word-inner ${wordClassName}`}>
                {word}
              </span>
            </span>
            {index < words.length - 1 ? ' ' : null}
          </Fragment>
        ))}
      </span>
    </Tag>
  );
}
