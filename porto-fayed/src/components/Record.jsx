import { motion, useReducedMotion } from 'framer-motion';
import { Download } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { easeOut, scrollReveal, viewportOnce } from '../lib/motion';

function Metric({ value, label }) {
  return (
    <div className="tile flex-col items-start justify-center gap-2">
      <span className="serif-display text-3xl text-accent sm:text-4xl">{value}</span>
      <span className="mono-meta text-muted">{label}</span>
    </div>
  );
}

export default function Record({ onNavigate }) {
  const { profile, experiences, education, publication, milestones } = portfolioData;
  const reduceMotion = useReducedMotion();
  const kpis = [...profile.stats, ...publication.metrics];

  return (
    <section id="record" className="section-space rule-top scroll-mt-24">
      <div className="page-container space-y-14">
        <motion.div
          variants={scrollReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col justify-between gap-7 border-b border-hairline pb-8 md:flex-row md:items-end"
        >
          <div className="max-w-2xl space-y-4">
            <p className="eyebrow">04 — Riwayat Kerja &amp; Rekam Jejak</p>
            <h2 className="serif-display text-4xl text-ink sm:text-6xl">
              Pengalaman <em className="font-normal text-ink/55">&amp; Kurikulum Vitae</em>
            </h2>
            <p className="text-base leading-relaxed text-muted sm:text-lg">
              Rekam jejak profesional, pengabdian di lingkungan kampus, dan kontribusi organisasi kemahasiswaan.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {profile.resumes.map((resume) => (
              <a key={resume.href} href={resume.href} download={resume.download} className="button-primary self-start md:self-auto">
                <Download size={14} className="shrink-0" aria-hidden="true" />
                <span>{resume.label}</span>
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          variants={scrollReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-7"
        >
          {kpis.map((metric) => (
            <Metric key={`${metric.value}-${metric.label}`} value={metric.value} label={metric.label} />
          ))}
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-8 lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="mono-meta text-accent">[ 01 ]</span>
              <h3 className="serif-display text-3xl text-ink sm:text-4xl">Riwayat Profesional &amp; Praktik Kerja</h3>
            </div>

            <div className="timeline-rail ml-1 space-y-6 pl-6 sm:ml-2 sm:pl-9">
              {experiences.map((exp, index) => (
                <motion.article
                  key={`${exp.role}-${exp.period}`}
                  initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={viewportOnce}
                  transition={{ duration: 0.55, ease: easeOut, delay: Math.min(index, 4) * 0.05 }}
                  className="card relative p-5 sm:p-7"
                >
                  <span className="timeline-node absolute -left-[5px] top-7" aria-hidden="true" />
                  <div className="flex flex-col justify-between gap-3 border-b border-hairline pb-4 sm:flex-row sm:items-start">
                    <div className="min-w-0">
                      <span className="eyebrow">{exp.badge}</span>
                      <h4 className="mt-2 font-serif text-2xl text-ink">{exp.role}</h4>
                      <p className="mt-1 text-xs font-medium text-ink/70">{exp.institution} • {exp.location}</p>
                    </div>
                    <span className="tag w-fit shrink-0 normal-case">{exp.period}</span>
                  </div>
                  <ul className="mt-4 space-y-2">
                    {exp.points.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-muted sm:text-base">
                        <span className="mt-1.5 text-xs text-accent" aria-hidden="true">◆</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              ))}
            </div>

            <motion.div
              variants={scrollReveal}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="card space-y-4 p-5 sm:p-7"
            >
              <div className="flex flex-col justify-between gap-3 border-b border-hairline pb-4 sm:flex-row sm:items-start">
                <div>
                  <span className="meta-label">SARJANA INFORMATIKA (S.KOM)</span>
                  <h4 className="mt-2 font-serif text-2xl text-ink">{education[0].institution}</h4>
                  <p className="mt-1 text-xs font-medium text-accent">{education[0].grade}</p>
                </div>
                <span className="tag w-fit shrink-0 normal-case">{education[0].period}</span>
              </div>
              <p className="text-sm leading-relaxed text-muted sm:text-base">{education[0].description}</p>
            </motion.div>
          </div>

          <div className="space-y-8 lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="mono-meta text-accent">[ 02 ]</span>
              <h3 className="serif-display text-3xl text-ink sm:text-4xl">Milestone</h3>
            </div>

            <div className="timeline-rail ml-1 space-y-6 pl-6 sm:ml-2 sm:pl-9">
              {milestones.map((milestone) => (
                <div key={`${milestone.year}-${milestone.label}`} className="relative">
                  <span className="timeline-node absolute -left-[5px] top-2" aria-hidden="true" />
                  <div className="space-y-1">
                    <span className="mono-meta text-accent/80">{milestone.year}</span>
                    <h4 className="font-serif text-xl text-ink">{milestone.label}</h4>
                    <p className="text-sm leading-relaxed text-muted">{milestone.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="card space-y-3 p-5 sm:p-6">
              <span className="eyebrow">Catatan Telemetri</span>
              <p className="text-sm leading-relaxed text-muted">
                Belum ada entri pembicaraan atau sertifikasi yang tercatat di portofolio ini. Hubungi saya jika Anda memerlukan daftar terbaru.
              </p>
              <button type="button" onClick={() => onNavigate('contact')} className="editorial-link mono-meta text-accent self-start">
                Buka kontak <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>

        <motion.div
          variants={scrollReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="space-y-8 border-t border-hairline pt-10"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="eyebrow">Publikasi Riset</p>
              <h3 className="serif-display text-3xl text-ink sm:text-4xl">{publication.title}</h3>
              <p className="font-serif text-lg italic text-ink/70">{publication.titleId}</p>
            </div>
            <span className="tag normal-case">{publication.venue} / {publication.year}</span>
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <p className="text-sm font-medium text-ink">{publication.authors}</p>
              <p className="text-sm leading-relaxed text-muted">{publication.affiliation}</p>
              <p className="text-sm leading-relaxed text-muted">{publication.abstract}</p>
              <div className="flex flex-wrap gap-1.5">
                {publication.keywords.map((keyword) => (
                  <span key={keyword} className="tag">{keyword}</span>
                ))}
              </div>
            </div>

            <div className="card p-5 lg:col-span-5">
              <span className="meta-label">Konfigurasi Eksperimen</span>
              <div className="mt-4 space-y-0">
                {publication.setup.map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between gap-4 border-b border-hairline py-3 last:border-b-0">
                    <span className="text-sm text-muted">{label}</span>
                    <span className="mono-meta text-accent">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {publication.figures.map((figure) => (
              <figure key={figure.src} className="figure-frame flex flex-col">
                <img
                  src={figure.src}
                  alt={figure.alt}
                  width={figure.width}
                  height={figure.height}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-contain p-3"
                />
                <figcaption className="mono-meta border-t border-hairline bg-surface-raised px-3 py-2 text-muted">
                  {figure.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
