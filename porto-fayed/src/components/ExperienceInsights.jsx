import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BookOpen, Briefcase, Building2, ChevronDown } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { accordionContent } from '../lib/motion';
import CountUp from './CountUp';
import Magnetic from './Magnetic';
import SplitHeading from './SplitHeading';
import { BurstTicks, CurvedArrow } from './HandDoodle';

export default function ExperienceInsights() {
  const { experiences, education, milestones, publication } = portfolioData;
  const [detailsOpen, setDetailsOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  const cards = [
    {
      id: 'posananta',
      icon: Briefcase,
      iconBg: 'bg-peach text-ink',
      quote:
        'Merancang antarmuka responsif, menyelaraskan implementasi desain ke kode, serta mengoptimalkan Core Web Vitals dan stabilitas front-end.',
      title: experiences[0].role,
      meta: `${experiences[0].institution} · ${experiences[0].period}`,
    },
    {
      id: 'upj',
      icon: Building2,
      iconBg: 'bg-sky text-ink',
      quote:
        'Dukungan teknis lab informatika ICT UPJ, anggota divisi Entrepreneurship HIMAFORKA, serta panitia publikasi acara kemahasiswaan KPUM.',
      title: 'Tech Support & Organisasi',
      meta: 'Universitas Pembangunan Jaya · 2022 - 2024',
    },
    {
      id: 'research',
      icon: BookOpen,
      iconBg: 'bg-sage text-ink',
      quote:
        'Klasifikasi otomatis 400 dokumen putusan E-Court menggunakan NLP & XGBoost dengan akurasi uji 98.75% dan F1-Score 0.99.',
      title: `Publikasi ${publication.venue}`,
      meta: 'Hyperparameter Optimization of XGBoost',
    },
  ];

  return (
    <section id="experience" data-parallax-scene className="section-block">
      <div className="page-container space-y-10">
        <header className="text-center">
          <p className="eyebrow">Experience &amp; Research</p>
          <div className="mt-2 flex items-center justify-center gap-2">
            <SplitHeading
              text="Rekam Jejak & Publikasi"
              className="display-heading text-3xl sm:text-5xl"
            />
            <span data-parallax="18" aria-hidden="true" className="flex shrink-0">
              <BurstTicks className="h-6 w-7 text-tan" />
            </span>
          </div>
        </header>

        <div className="relative">
          <CurvedArrow className="animate-float-gentle absolute -left-8 top-12 hidden h-10 w-10 rotate-90 text-ink/40 xl:block" />

          <div
            data-reveal-stagger
            data-stagger="0.09"
            className="grid grid-cols-1 gap-5 md:grid-cols-3"
          >
            {cards.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.id}
                  data-reveal-item
                  className="editorial-card flex flex-col justify-between p-6"
                >
                  <div className="flex items-start gap-4">
                    <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line ${item.iconBg}`}>
                      <Icon size={19} aria-hidden="true" />
                    </span>
                    <p className="text-xs leading-relaxed text-muted sm:text-[0.83rem]">
                      “{item.quote}”
                    </p>
                  </div>

                  <div className="mt-5 flex items-end justify-between gap-3 border-t border-line pt-4">
                    <div>
                      <h3 className="text-sm font-bold text-ink">{item.title}</h3>
                      <p className="mt-0.5 text-[11px] font-medium text-muted">{item.meta}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="text-center">
          <Magnetic strength={0.18} max={8}>
            <button
              type="button"
              onClick={() => setDetailsOpen((prev) => !prev)}
              aria-expanded={detailsOpen}
              aria-controls="experience-research-details"
              className="spotlight spotlight-light btn-light-pill"
            >
              <span>{detailsOpen ? 'Tutup Detail Riwayat & Riset' : 'Lihat Timeline Pengalaman & Grafik Riset'}</span>
              <ChevronDown
                size={15}
                className={`transition-transform duration-300 ${detailsOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
          </Magnetic>
        </div>

        <AnimatePresence initial={false}>
          {detailsOpen && (
            <motion.div
              id="experience-research-details"
              initial={reduceMotion ? false : accordionContent.collapsed}
              animate={accordionContent.open}
              exit={reduceMotion ? { opacity: 0 } : accordionContent.exit}
              className="overflow-hidden"
            >
              <div className="grid gap-8 rounded-[28px] border border-line bg-surface p-6 shadow-sm sm:p-9 lg:grid-cols-12">
                {/* Left: Timeline & Education */}
                <div className="space-y-6 lg:col-span-6">
                  <div>
                    <p className="eyebrow">Riwayat Lengkap</p>
                    <h3 className="display-heading mt-1 text-2xl text-ink">
                      Pengalaman &amp; Pendidikan
                    </h3>
                  </div>

                  <div className="space-y-5">
                    {experiences.map((exp) => (
                      <article key={`${exp.role}-${exp.period}`} className="border-l-2 border-tan pl-4">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-tan">
                          {exp.badge} · {exp.period}
                        </span>
                        <h4 className="mt-1 text-base font-bold text-ink">{exp.role}</h4>
                        <p className="text-xs font-medium text-muted">
                          {exp.institution} · {exp.location}
                        </p>
                        <ul className="mt-2 space-y-1.5">
                          {exp.points.map((point) => (
                            <li key={point} className="text-xs leading-relaxed text-muted">
                              • {point}
                            </li>
                          ))}
                        </ul>
                      </article>
                    ))}
                  </div>

                  <div className="rounded-2xl border border-line bg-canvas/70 p-4">
                    <span className="eyebrow">Pendidikan</span>
                    <h4 className="mt-1 text-base font-bold text-ink">{education[0].institution}</h4>
                    <p className="text-xs font-semibold text-tan">{education[0].degree} ({education[0].grade})</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">{education[0].description}</p>
                  </div>

                  <div className="space-y-2 border-t border-line pt-4">
                    <p className="eyebrow">Milestone</p>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {milestones.map((m) => (
                        <div key={`${m.year}-${m.label}`} className="rounded-xl border border-line bg-canvas/50 p-3">
                          <span className="text-[11px] font-bold text-tan">{m.year}</span>
                          <p className="text-xs font-semibold text-ink">{m.label}</p>
                          <p className="mt-0.5 text-[11px] leading-snug text-muted">{m.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right: ICUSME 2026 Research & Figures */}
                <div id="notes" className="space-y-5 lg:col-span-6">
                  <div>
                    <span className="rounded-full bg-sage px-3 py-1 text-[11px] font-bold text-ink">
                      {publication.venue} / {publication.year}
                    </span>
                    <h3 className="display-heading mt-3 text-xl text-ink sm:text-2xl">
                      {publication.title}
                    </h3>
                    <p className="mt-1 text-xs italic text-muted">{publication.titleId}</p>
                    <p className="mt-2 text-xs font-semibold text-ink">
                      {publication.authors} · {publication.affiliation}
                    </p>
                  </div>

                  <p className="text-xs leading-relaxed text-muted">{publication.abstract}</p>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {publication.metrics.map((metric) => (
                      <div key={metric.label} className="rounded-xl border border-line bg-canvas/70 p-3">
                        <CountUp
                          value={metric.value}
                          className="display-heading block text-lg font-bold text-ink"
                        />
                        <div className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {publication.figures.map((figure) => (
                      <figure key={figure.src} className="overflow-hidden rounded-xl border border-line bg-white p-2">
                        <img
                          src={figure.src}
                          alt={figure.alt}
                          width={figure.width}
                          height={figure.height}
                          loading="lazy"
                          className="aspect-[4/3] w-full object-contain"
                        />
                        <figcaption className="mt-1.5 border-t border-line pt-1.5 text-[10px] leading-snug text-muted">
                          {figure.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
