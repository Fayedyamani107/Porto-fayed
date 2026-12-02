import { useEffect, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { gsap } from 'gsap';
import { ArrowRight, Mail, Play } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { easeOut } from '../lib/motion';
import Magnetic from './Magnetic';
import { CurvedArrow, FigmaIcon, GitHubIcon, LinkedInIcon, SparkAccent, SquiggleUnderline } from './HandDoodle';

export default function Hero({ onNavigate, onOpenShowreel }) {
  const { profile } = portfolioData;
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 32]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 14]);
  const cardTopY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const cardBottomY = useTransform(scrollYProgress, [0, 1], [0, -18]);

  const blobARef = useRef(null);
  const blobBRef = useRef(null);

  useEffect(() => {
    if (reduceMotion) return undefined;
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;

    const section = sectionRef.current;
    const layers = [
      { element: blobARef.current, depth: 24 },
      { element: blobBRef.current, depth: -18 },
    ].filter((layer) => layer.element);

    if (!section || !layers.length) return undefined;

    const movers = layers.map(({ element, depth }) => ({
      element,
      x: gsap.quickTo(element, 'x', { duration: 0.9, ease: 'power2.out' }),
      y: gsap.quickTo(element, 'y', { duration: 0.9, ease: 'power2.out' }),
      depth,
    }));

    const handleMove = (event) => {
      const rect = section.getBoundingClientRect();
      const relativeX = (event.clientX - rect.left) / rect.width - 0.5;
      const relativeY = (event.clientY - rect.top) / rect.height - 0.5;

      movers.forEach((mover) => {
        mover.x(relativeX * mover.depth);
        mover.y(relativeY * mover.depth);
      });
    };

    const handleLeave = () => {
      movers.forEach((mover) => {
        mover.x(0);
        mover.y(0);
      });
    };

    section.addEventListener('pointermove', handleMove);
    section.addEventListener('pointerleave', handleLeave);

    return () => {
      section.removeEventListener('pointermove', handleMove);
      section.removeEventListener('pointerleave', handleLeave);
      movers.forEach((mover) => gsap.killTweensOf(mover.element));
    };
  }, [reduceMotion]);

  const socialItems = [
    {
      name: 'GitHub',
      href: 'https://github.com/Fayedyamani107',
      icon: GitHubIcon,
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/fayed-yamani-40a9043b8/',
      icon: LinkedInIcon,
    },
    {
      name: 'Figma',
      href: 'https://www.figma.com/design/3xuMIXDkboOZYWLgeKlQE3/AyoBelajar?t=bF79WTrYHZ9eivr0-0',
      icon: FigmaIcon,
    },
    {
      name: 'Email',
      href: `mailto:${profile.email}`,
      icon: Mail,
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="home"
      data-parallax-scene
      className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      {/* Soft organic background washes */}
      <div
        aria-hidden="true"
        data-parallax="72"
        className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px]"
      >
        <div className="animate-drift-a h-full w-full">
          <div ref={blobARef} className="h-full w-full rounded-full bg-peach/80 blur-2xl will-change-transform" />
        </div>
      </div>
      <div
        aria-hidden="true"
        data-parallax="-58"
        className="pointer-events-none absolute -left-24 bottom-0 h-[320px] w-[320px]"
      >
        <div className="animate-drift-b h-full w-full">
          <div ref={blobBRef} className="h-full w-full rounded-full bg-sage/60 blur-2xl will-change-transform" />
        </div>
      </div>

      <div className="page-container relative z-10 grid items-center gap-12 lg:grid-cols-[1.06fr_0.94fr] lg:gap-10">
        {/* Left column */}
        <motion.div style={reduceMotion ? undefined : { y: contentY }}>
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.55, ease: easeOut }}
            className="mb-4 inline-flex items-center gap-3 rounded-full bg-peach px-3.5 py-1.5"
          >
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink">
              Hello, I&apos;m
            </span>
            <span className="h-px w-6 bg-ink/40" aria-hidden="true" />
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.72, delay: 0.06, ease: easeOut }}
          >
            <h1 className="display-heading text-[clamp(3rem,7.2vw,5.2rem)] leading-[1.02]">
              {profile.name}
            </h1>
            <SquiggleUnderline className="mt-1 h-4 w-44 sm:w-52" />
          </motion.div>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.65, delay: 0.16, ease: easeOut }}
            className="mt-5 max-w-xl text-xl font-bold leading-snug text-ink sm:text-[1.65rem]"
          >
            UI/UX Designer &amp; Developer Who Builds{' '}
            <span className="font-display italic font-semibold text-tan">
              Digital Experiences
            </span>{' '}
            That People Love.
          </motion.p>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.65, delay: 0.24, ease: easeOut }}
            className="mt-4 max-w-lg text-sm leading-relaxed text-muted sm:text-base"
          >
            {profile.shortBio}
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.65, delay: 0.32, ease: easeOut }}
            className="mt-7 flex flex-wrap items-center gap-3.5"
          >
            <Magnetic strength={0.22} max={10}>
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="spotlight btn-dark-pill group/btn"
              >
                <span>Lihat Proyek</span>
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </Magnetic>

            <Magnetic strength={0.22} max={10}>
              <button
                type="button"
                onClick={onOpenShowreel}
                className="spotlight spotlight-light btn-light-pill group/btn"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ink text-white transition-transform duration-300 group-hover/btn:scale-110">
                  <Play size={10} className="ml-0.5 fill-current" aria-hidden="true" />
                </span>
                <span>Putar Intro</span>
              </button>
            </Magnetic>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.6, delay: 0.42, ease: easeOut }}
            className="mt-9 flex flex-wrap items-center gap-6"
          >
            <div className="flex items-center gap-2.5">
              {socialItems.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    aria-label={item.name}
                    className="social-circle"
                  >
                    <Icon size={16} aria-hidden="true" />
                  </a>
                );
              })}
            </div>

            <div className="inline-flex items-center gap-2.5 text-xs font-medium text-ink">
              <span className="h-2.5 w-2.5 rounded-full bg-[#2F9E44]" aria-hidden="true" />
              <span>
                <strong className="font-semibold">Tersedia</strong> untuk proyek baru
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right column portrait composition */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: reduceMotion ? 0 : 0.8, delay: 0.14, ease: easeOut }}
          style={reduceMotion ? undefined : { y: portraitY }}
          className="relative mx-auto w-full max-w-[440px] py-4 sm:py-6"
        >
          {/* Organic sage & peach shapes behind portrait */}
          <div
            aria-hidden="true"
            data-parallax="38"
            className="absolute right-4 top-6 h-64 w-64 rounded-[44%_56%_62%_38%/48%_44%_56%_52%] bg-sage/85"
          />
          <div
            aria-hidden="true"
            data-parallax="-30"
            className="absolute bottom-6 left-2 h-44 w-44 rounded-[58%_42%_45%_55%/50%_58%_42%_50%] bg-peach"
          />

          {/* Top-left handwritten margin note */}
          <div className="animate-float-gentle pointer-events-none absolute -left-2 top-2 z-20 hidden sm:block">
            <p className="font-script-note -rotate-6 text-lg text-ink/75">
              Good Design,<br />Brighter Experience
            </p>
            <CurvedArrow className="ml-8 mt-1 h-7 w-10 text-ink/50" />
          </div>

          {/* Portrait frame */}
          <div className="relative z-10 mx-auto w-[86%] overflow-hidden rounded-[28px] border border-line bg-surface p-2.5 shadow-[0_24px_50px_-24px_rgba(24,27,34,0.22)]">
            <div className="aspect-[382/460] overflow-hidden rounded-[22px] bg-surface-2">
              <img
                src="/fayed.jpg"
                alt={`Potret ${profile.name}`}
                width="382"
                height="460"
                fetchPriority="high"
                className="h-full w-full object-cover object-[center_18%]"
              />
            </div>
          </div>

          {/* Floating stat card: Top right */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: reduceMotion ? 0 : 0.6, delay: 0.36, ease: easeOut }}
            style={reduceMotion ? undefined : { y: cardTopY }}
            className="editorial-card absolute right-0 top-10 z-20 max-w-[155px] px-4 py-3 sm:right-0 sm:top-12"
          >
            <SparkAccent className="absolute -right-2 -top-4 h-6 w-6 text-ink/70" />
            <div className="display-heading text-2xl font-bold text-ink">3.05</div>
            <div className="mt-0.5 text-[11px] font-medium leading-snug text-muted">
              IPK Teknik Informatika UPJ
            </div>
          </motion.div>

          {/* Floating stat card: Bottom left */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: reduceMotion ? 0 : 0.6, delay: 0.44, ease: easeOut }}
            style={reduceMotion ? undefined : { y: cardBottomY }}
            className="editorial-card absolute bottom-10 left-0 z-20 max-w-[150px] px-4 py-3 sm:bottom-12"
          >
            <div className="display-heading text-2xl font-bold text-ink">04+</div>
            <div className="mt-0.5 text-[11px] font-medium leading-snug text-muted">
              Tahun Belajar &amp; Berkarya
            </div>
          </motion.div>

          {/* Bottom-right handwritten margin note */}
          <div className="animate-float-reverse pointer-events-none absolute -bottom-1 right-0 z-20 hidden sm:block">
            <p className="font-script-note rotate-3 text-right text-base text-ink/70">
              Ideas, Design,<br />Create, Repeat
            </p>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.9, ease: easeOut }}
        className="relative z-10 mt-10 flex justify-center sm:mt-12"
      >
        <button
          type="button"
          onClick={() => onNavigate('about')}
          className="scroll-cue group"
          aria-label="Gulir ke bagian tentang"
        >
          <span className="eyebrow transition-colors duration-300 group-hover:text-ink">Scroll</span>
          <span className="scroll-cue-track" aria-hidden="true">
            <span className="scroll-cue-dot" />
          </span>
        </button>
      </motion.div>
    </section>
  );
}
