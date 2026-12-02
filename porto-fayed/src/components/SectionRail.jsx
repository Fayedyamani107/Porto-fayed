import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

const railSections = [
  { id: 'home', num: '01', label: 'Home' },
  { id: 'about', num: '02', label: 'About' },
  { id: 'services', num: '03', label: 'Services' },
  { id: 'projects', num: '04', label: 'Work' },
  { id: 'experience', num: '05', label: 'Experience' },
  { id: 'contact', num: '06', label: 'Contact' },
];

export default function SectionRail({ activeSection, onNavigate }) {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <nav
      aria-label="Navigasi bagian halaman"
      className="section-rail fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 xl:block"
    >
      <div className="flex flex-col">
        <span className="eyebrow mb-2.5 pl-2 text-[9px] tracking-[0.24em]">Index</span>
        <div className="relative flex flex-col gap-1.5">
          <span className="absolute left-[13px] top-0 h-full w-px bg-line" aria-hidden="true" />
          {!reduceMotion && (
            <motion.span
              aria-hidden="true"
              style={{ scaleY: progress }}
              className="absolute left-[13px] top-0 h-full w-px origin-top bg-tan"
            />
          )}

          {railSections.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate(item.id);
                }}
                aria-current={isActive ? 'true' : undefined}
                aria-label={`${item.num} ${item.label}`}
                className="group relative flex items-center"
              >
                <span
                  className={`relative z-10 flex h-[27px] w-[27px] items-center justify-center rounded-full border text-[9px] font-bold transition-all duration-300 ${
                    isActive
                      ? 'border-tan bg-tan text-white shadow-[0_4px_12px_-4px_rgba(179,131,82,0.8)]'
                      : 'border-line bg-canvas text-muted group-hover:border-ink group-hover:text-ink'
                  }`}
                >
                  {item.num}
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-full ml-2.5 -translate-x-1 whitespace-nowrap rounded-full border border-line bg-surface/95 px-2.5 py-1 text-[10px] font-semibold text-ink opacity-0 shadow-sm backdrop-blur-sm transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                >
                  {item.label}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
