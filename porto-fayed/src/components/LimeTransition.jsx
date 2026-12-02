import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function LimeTransition({ onNavigate }) {
  const sectionRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const progress = useTransform(scrollYProgress, [0, 0.5, 1], [0.12, 1, 0.12]);

  return (
    <section ref={sectionRef} aria-label="Transisi ke prinsip kerja" className="relative my-6 md:my-10">
      <div className="lime-transition overflow-hidden rounded-[28px] md:rounded-[40px]">
        <div className="lime-transition__wave" aria-hidden="true" />
        <div className="relative z-10 mx-auto flex max-w-6xl flex-col justify-between gap-8 px-6 py-10 sm:px-10 md:flex-row md:items-end md:py-14">
          <div className="max-w-3xl space-y-3">
            <p className="eyebrow">Transisi / Fokus Kerja</p>
            <p className="serif-display text-4xl leading-none sm:text-6xl md:text-7xl">
              Dari rancangan ke <em className="font-normal text-black/45">kode nyata</em>.
            </p>
            <p className="max-w-xl text-sm leading-relaxed text-black/70 sm:text-base">
              Estetika visual itu penting, tapi user experience adalah segalanya. Saya membangun produk digital yang tidak sekadar tampil modern, melainkan juga responsif, fast-loading, dan dirancang untuk memecahkan masalah penggunanya.
            </p>
          </div>

          <button type="button" onClick={() => onNavigate('record')} className="button-secondary self-start whitespace-nowrap md:self-auto">
            Tinjau Timeline CV <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>
        <motion.span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1 origin-left bg-black/25"
          style={{ scaleX: reduceMotion ? 1 : progress }}
        />
      </div>
    </section>
  );
}
