import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Code2, Cpu, Layers, PenTool } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { accordionContent } from '../lib/motion';
import SplitHeading from './SplitHeading';
import { BurstTicks } from './HandDoodle';

const serviceCards = [
  {
    id: 'design',
    title: 'UI/UX Design',
    desc: 'Merancang antarmuka bersih, wireframing, dan purwarupa interaktif di Figma.',
    icon: PenTool,
    bg: 'bg-peach',
    iconBg: 'bg-white/80 text-ink',
    groupKey: 'Design',
  },
  {
    id: 'web',
    title: 'Web Development',
    desc: 'Membangun web cepat, responsif, dan terstruktur dengan React & Tailwind CSS.',
    icon: Code2,
    bg: 'bg-sky',
    iconBg: 'bg-white/80 text-ink',
    groupKey: 'Engineering',
  },
  {
    id: 'systems',
    title: 'Design Systems',
    desc: 'Menyusun komponen autolayout, token tipografi, dan kontras aksesibel.',
    icon: Layers,
    bg: 'bg-sage/75',
    iconBg: 'bg-white/80 text-ink',
    groupKey: 'Soft Skills',
  },
  {
    id: 'backend',
    title: 'Backend & Data',
    desc: 'Pengembangan Node.js, PHP/MySQL, Python, serta riset klasifikasi XGBoost.',
    icon: Cpu,
    bg: 'bg-surface-2',
    iconBg: 'bg-white/80 text-ink',
    groupKey: 'Additional',
  },
];

export default function SkillsRow() {
  const { profile, skills } = portfolioData;
  const [selectedGroup, setSelectedGroup] = useState(null);
  const reduceMotion = useReducedMotion();

  const groups = [
    ['Design', skills.design],
    ['Engineering', skills.engineering],
    ['Additional', skills.additional],
    ['Soft Skills', skills.soft],
  ];

  const handleCardClick = (groupKey) => {
    setSelectedGroup((prev) => (prev === groupKey ? null : groupKey));
  };

  return (
    <section id="services" data-parallax-scene className="section-block">
      <div className="page-container space-y-10">
        <header className="relative text-center">
          <p className="eyebrow">What I Do</p>
          <div className="mt-2 flex items-center justify-center gap-2">
            <SplitHeading
              text="Skills & Services"
              className="display-heading text-3xl sm:text-5xl"
            />
            <span data-parallax="18" aria-hidden="true" className="flex shrink-0">
              <BurstTicks className="h-6 w-7 text-tan" />
            </span>
          </div>
          <p data-reveal className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            Kombinasi perancangan antarmuka dan implementasi front-end modern untuk menghasilkan produk digital yang rapi.
          </p>
        </header>

        <div
          data-reveal-stagger
          data-stagger="0.08"
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {serviceCards.map((card) => {
            const Icon = card.icon;
            const isSelected = selectedGroup === card.groupKey;
            return (
              <div
                key={card.id}
                data-reveal-item
                className={`sheen-card group relative flex flex-col justify-between overflow-hidden rounded-[22px] border p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-[0_18px_34px_-18px_rgba(24,27,34,0.18)] ${
                  card.bg
                } ${isSelected ? 'border-ink ring-1 ring-ink/15' : 'border-line'}`}
              >
                <div>
                  <span className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border border-line ${card.iconBg}`}>
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  <h3 className="display-heading mt-5 text-xl font-bold text-ink">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {card.desc}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleCardClick(card.groupKey)}
                  aria-expanded={isSelected}
                  aria-controls="skills-details-panel"
                  className="mt-6 flex w-full items-center justify-between gap-3 border-t border-ink/10 pt-3.5 text-left"
                >
                  <span className="text-xs font-semibold text-ink/70 transition-colors group-hover:text-ink">
                    {isSelected ? 'Tutup rincian' : 'Lihat keahlian'}
                  </span>
                  <span className="circle-arrow-btn" aria-hidden="true">
                    <ArrowRight
                      size={15}
                      className={`transition-transform duration-300 ${isSelected ? 'rotate-90' : ''}`}
                    />
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        <AnimatePresence initial={false}>
          {selectedGroup && (
            <motion.div
              id="skills-details-panel"
              initial={reduceMotion ? false : accordionContent.collapsed}
              animate={accordionContent.open}
              exit={reduceMotion ? { opacity: 0 } : accordionContent.exit}
              className="overflow-hidden"
            >
              <div className="rounded-[24px] border border-line bg-surface p-6 shadow-sm sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
                  <div>
                    <p className="eyebrow">Daftar Perangkat &amp; Keahlian</p>
                    <h3 className="display-heading mt-1 text-2xl text-ink">
                      {selectedGroup === 'ALL' ? 'Semua Keahlian' : selectedGroup}
                    </h3>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {groups.map(([label]) => (
                      <button
                        key={label}
                        type="button"
                        onClick={() => setSelectedGroup(label)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                          selectedGroup === label
                            ? 'bg-ink text-white'
                            : 'bg-surface-2 text-muted hover:text-ink'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {groups.map(([label, items]) => {
                    const active = selectedGroup === label;
                    return (
                      <div
                        key={label}
                        className={`rounded-2xl border p-4 transition-colors ${
                          active ? 'border-ink/30 bg-peach/45' : 'border-line bg-canvas/50'
                        }`}
                      >
                        <h4 className="eyebrow mb-3 text-ink">{label}</h4>
                        <ul className="space-y-2">
                          {items.map((item) => (
                            <li key={item} className="text-sm leading-snug text-muted">
                              • {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>

                <p className="mt-5 border-t border-line pt-4 text-xs font-medium text-muted">
                  Status saat ini: <span className="font-semibold text-ink">{profile.availability}</span>
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="text-center">
          <button
            type="button"
            onClick={() => setSelectedGroup((prev) => (prev ? null : 'Design'))}
            className="text-xs font-semibold text-muted underline-offset-4 transition-colors hover:text-ink hover:underline"
          >
            {selectedGroup ? 'Sembunyikan daftar keahlian lengkap' : 'Lihat seluruh perangkat & keahlian teknis →'}
          </button>
        </div>
      </div>
    </section>
  );
}
