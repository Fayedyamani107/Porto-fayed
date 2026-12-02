import { useEffect, useMemo, useRef, useState } from 'react';

function parseValue(value) {
  const text = String(value);
  const match = text.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;

  const [, prefix, numeric, suffix] = match;
  const [integerPart, decimalPart = ''] = numeric.split('.');

  return {
    text,
    prefix,
    suffix,
    target: Number(numeric),
    decimals: decimalPart.length,
    pad: integerPart.length,
  };
}

function renderValue(current, config) {
  const factor = 10 ** config.decimals;
  const scaled = Math.max(0, Math.round(current * factor));
  const integer = String(Math.floor(scaled / factor)).padStart(config.pad, '0');
  const decimal = config.decimals
    ? `.${String(scaled % factor).padStart(config.decimals, '0')}`
    : '';

  return `${config.prefix}${integer}${decimal}${config.suffix}`;
}

export default function CountUp({ value, duration = 1500, className = '' }) {
  const config = useMemo(() => parseValue(value), [value]);
  const [display, setDisplay] = useState(() => {
    if (!config) return String(value);
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return prefersReduced ? config.text : renderValue(0, config);
  });
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !config) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return undefined;

    let frame = 0;
    let started = false;

    const run = () => {
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(renderValue(config.target * eased, config));
        if (progress < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;
        started = true;
        run();
        observer.disconnect();
      },
      { threshold: 0.45 },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [config, duration]);

  if (!config) {
    return <span className={className}>{value}</span>;
  }

  return (
    <span ref={ref} className={className}>
      <span aria-hidden="true">{display}</span>
      <span className="sr-only">{config.text}</span>
    </span>
  );
}
