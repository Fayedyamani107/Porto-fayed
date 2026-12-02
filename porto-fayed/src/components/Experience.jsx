import { motion } from 'framer-motion';
import { Briefcase, Download, GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { easeOut, scrollReveal, viewportOnce } from '../lib/motion';

export default function Experience({ onNavigate }) {
  const { experiences, education } = portfolioData;

  return (
    <div className="w-full py-12 md:py-20">
      <div className="page-container space-y-14">
        <motion.div
          variants={scrollReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col justify-between gap-7 border-b border-hairline pb-8 md:flex-row md:items-end"
        >
          <div className="max-w-2xl space-y-4">
            <p className="eyebrow">03 — Riwayat Kerja &amp; Rekam Jejak</p>
            <h1 className="display-title text-4xl text-ink sm:text-6xl">
              Pengalaman <span className="italic text-ink/60">&amp; Kurikulum Vitae</span>
            </h1>
            <p className="font-sans-body text-base leading-relaxed text-ink/70 sm:text-lg">
              Rekam jejak profesional, pengabdian di lingkungan kampus, dan kontribusi organisasi kemahasiswaan.
            </p>
          </div>

          <a
            href="/resume-fayed.pdf"
            download="Resume-Fayed-Yamani.pdf"
            className="button-primary self-start md:self-auto"
          >
            <Download size={14} className="text-surface" />
            <span>Unduh Resume (PDF)</span>
          </a>
        </motion.div>

        <div className="space-y-8">
          <motion.div
            variants={scrollReveal}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex items-center gap-3"
          >
            <Briefcase size={19} className="shrink-0 text-accent" />
            <h2 className="font-serif-editorial text-2xl text-ink sm:text-3xl">
              Riwayat Profesional &amp; Praktik Kerja
            </h2>
          </motion.div>

          <div className="ml-1.5 space-y-10 border-l border-hairline pl-6 sm:ml-2 sm:pl-9">
            {experiences.map((exp, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={viewportOnce}
                transition={{ duration: 0.55, ease: easeOut, delay: index * 0.06 }}
                className="card relative p-5 sm:p-7"
              >
                <span
                  className="absolute -left-[7px] top-6 h-3 w-3 border border-ink bg-surface"
                  aria-hidden="true"
                />

                <div className="flex flex-col justify-between gap-3 border-b border-hairline pb-4 sm:flex-row sm:items-start">
                  <div className="min-w-0">
                    <span className="eyebrow">{exp.badge}</span>
                    <h3 className="mt-2 font-serif-editorial text-2xl text-ink">{exp.role}</h3>
                    <p className="mt-1 text-xs font-medium text-ink/70">
                      {exp.institution} • {exp.location}
                    </p>
                  </div>
                  <span className="tag w-fit shrink-0 normal-case">{exp.period}</span>
                </div>

                <ul className="mt-4 space-y-2">
                  {exp.points.map((pt, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm leading-relaxed text-ink/70 sm:text-base"
                    >
                      <span className="mt-1.5 text-xs text-accent" aria-hidden="true">
                        &#9670;
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>

        <motion.div
          variants={scrollReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="space-y-8 border-t border-hairline pt-8"
        >
          <div className="flex items-center gap-3">
            <GraduationCap size={21} className="shrink-0 text-accent" />
            <h2 className="font-serif-editorial text-2xl text-ink sm:text-3xl">Pendidikan Formal</h2>
          </div>

          <div className="card space-y-4 p-5 sm:p-7">
            <div className="flex flex-col justify-between gap-3 border-b border-hairline pb-4 sm:flex-row sm:items-start">
              <div>
                <span className="meta-label">SARJANA INFORMATIKA (S.KOM)</span>
                <h3 className="mt-2 font-serif-editorial text-2xl text-ink">
                  {education[0].institution}
                </h3>
                <p className="mt-1 text-xs font-medium text-accent">{education[0].grade}</p>
              </div>
              <span className="tag w-fit shrink-0 normal-case">{education[0].period}</span>
            </div>
            <p className="font-sans-body text-sm leading-relaxed text-ink/70 sm:text-base">
              {education[0].description}
            </p>
          </div>
        </motion.div>

        <motion.div
          variants={scrollReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="dark-band soft-panel flex flex-col justify-between gap-6 p-6 sm:p-8 md:flex-row md:items-center"
        >
          <div className="space-y-1">
            <h3 className="font-serif-editorial text-2xl text-ink">
              Ingin meninjau portofolio atau referensi langsung?
            </h3>
            <p className="font-sans-body text-xs text-ink/70">
              Hubungi langsung Fayed untuk surat rekomendasi kerja dan berkas transkrip resmi.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="button-primary button-on-dark self-start md:self-auto"
          >
            Buka Halaman Kontak &rarr;
          </button>
        </motion.div>
      </div>
    </div>
  );
}
