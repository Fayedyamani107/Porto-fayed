import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { easeOut, scrollReveal, staggerReveal, viewportOnce } from '../lib/motion';
import EditorialObject from './EditorialObject';
import ProjectCard from './ProjectCard';

function WordmarkLine({ text, outline = false, reduceMotion }) {
  return (
    <span className={`wordmark ${outline ? 'wordmark-outline' : ''}`} aria-hidden="true">
      {text.split('').map((char, index) => (
        <motion.span
          key={`${char}-${index}`}
          className="wordmark-letter"
          initial={reduceMotion ? { y: 0 } : { y: '110%' }}
          animate={{ y: 0 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: 0.85, delay: index * 0.07, ease: easeOut }
          }
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}

export default function Home({ onNavigate, onSelectProject }) {
  const { profile, pillars, projects } = portfolioData;
  const reduceMotion = false;
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 700], [0, -120]);
  const heroOpacity = useTransform(scrollY, [0, 520], [1, 0]);
  const heroMotionStyle = reduceMotion ? undefined : { y: heroY, opacity: heroOpacity };

  return (
    <div className="w-full">
      <section className="hero-pink pink-field">
        <div className="page-container flex min-h-[calc(100svh-var(--site-header-height))] flex-col justify-between py-8">
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.6, ease: easeOut }}
            className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4 font-mono text-[0.68rem] uppercase tracking-[0.18em]"
          >
            <span>{profile.location}</span>
            <span>[ UI/UX × Web Architecture ]</span>
          </motion.div>

          <motion.div style={heroMotionStyle} className="flex flex-col items-center py-12 text-center">
            <h1 aria-label={profile.name} className="flex flex-col items-center">
              <WordmarkLine text="FAYED" reduceMotion={reduceMotion} />
              <WordmarkLine text="YAMANI" outline reduceMotion={reduceMotion} />
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reduceMotion ? 0 : 0.6, delay: 0.5 }}
            className="flex flex-wrap items-end justify-between gap-4 border-t border-hairline pt-5"
          >
            <span className="scroll-cue">scroll to explore</span>
            <span className="scroll-cue">00 — Personal Dossier</span>
          </motion.div>
        </div>
      </section>

      <section className="ink-field border-b border-hairline py-20 md:py-32">
        <div className="page-container grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="space-y-9 lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.55, ease: easeOut }}
              className="eyebrow"
            >
              {profile.role}
            </motion.p>

            <motion.h2
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.7, delay: 0.08, ease: easeOut }}
              className="display-title max-w-5xl text-4xl text-ink sm:text-6xl lg:text-7xl"
            >
              Menciptakan antarmuka web yang{' '}
              <span className="text-accent">bersih</span>,{' '}
              <span className="text-accent">nyaman digunakan</span>, dan dibangun dengan kode yang presisi.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.55, delay: 0.16, ease: easeOut }}
              className="font-sans-body max-w-2xl text-base leading-relaxed text-ink/70 sm:text-lg"
            >
              {profile.shortBio}
            </motion.p>

            <div className="flex flex-wrap items-center gap-x-7 gap-y-4 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="button-primary"
              >
                <span>Eksplorasi Proyek </span>
                <ArrowRight size={15} className="shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="editorial-link min-h-11 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-ink"
              >
                Tentang Saya  &rarr;
              </button>
            </div>

            <div className="grid max-w-2xl grid-cols-1 gap-x-8 gap-y-6 border-t border-hairline pt-8 sm:grid-cols-3">
              {profile.stats.map((stat, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="display-title text-3xl text-ink sm:text-4xl">{stat.value}</div>
                  <div className="meta-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="mx-auto flex max-w-sm flex-col gap-5 lg:max-w-none">
              <EditorialObject className="h-20 w-20 self-end sm:h-24 sm:w-24" />

              <figure className="soft-frame border border-hairline bg-surface-raised p-4 sm:p-5">
                <div className="soft-frame relative aspect-[4/5] border border-hairline bg-surface">
                  <img
                    src="/fayed.jpg"
                    alt="Fayed Yamani — UI/UX Designer & Web Developer"
                    loading="eager"
                    fetchPriority="high"
                    width="382"
                    height="503"
                    className="absolute inset-0 h-full w-full object-cover object-[center_20%] grayscale transition-all duration-700 ease-out hover:grayscale-0"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface/95 via-surface/45 to-transparent" />
                  <figcaption className="relative z-10 flex h-full flex-col justify-end gap-1.5 p-5 text-ink">
                    <span className="w-fit bg-accent px-2 py-0.5 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-surface">
                      Tangerang &amp; Jakarta
                    </span>
                    <span className="display-title text-2xl text-ink">Fayed Yamani</span>
                    <span className="text-xs leading-relaxed text-ink/85">
                      Informatika UPJ • UI/UX &amp; Web Developer
                    </span>
                  </figcaption>
                </div>

                <blockquote className="pt-4 text-center font-serif-editorial text-xs italic leading-relaxed text-ink/70">
                  "Desain yang baik berawal dari kesederhanaan: visual yang bersih, fungsionalitas yang terarah, dan pengalaman yang menghargai efisiensi waktu penggunanya."
                </blockquote>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-hairline pt-3 font-mono text-[0.68rem] tracking-wide text-ink/55">
                  <span>UPJ • 2026</span>
                  <button
                    type="button"
                    onClick={() => onNavigate('about')}
                    className="editorial-link text-accent"
                  >
                    Profil Lengkap &rarr;
                  </button>
                </div>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section className="ink-field py-20 md:py-28">
        <div className="page-container space-y-10">
          <motion.div
            variants={scrollReveal}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex flex-col justify-between gap-5 border-b border-hairline pb-6 md:flex-row md:items-end"
          >
            <div className="space-y-2">
              <p className="eyebrow">02 — Selected Works (2024 — 2026)</p>
              <h2 className="display-title text-3xl text-ink sm:text-5xl">
                Karya Pilihan <span className="text-accent">&amp; Studi Kasus</span>
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="editorial-link min-h-11 self-start font-mono text-[0.7rem] uppercase tracking-[0.16em] text-ink md:self-auto"
            >
              Lihat Seluruh Proyek ({projects.length}) &rarr;
            </button>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {projects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                onSelect={onSelectProject}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="pink-field py-20 md:py-28">
        <div className="page-container space-y-12">
          <motion.div
            variants={scrollReveal}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="max-w-4xl space-y-4"
          >
            <span className="eyebrow">03 — Prinsip &amp; Pola Pikir</span>
            <h2 className="display-title text-4xl text-ink sm:text-6xl">
              Prinsip <span className="wordmark-outline">Desain &amp; Coding</span>.
            </h2>
            <p className="font-sans-body max-w-2xl text-base leading-relaxed text-ink/75 sm:text-lg">
              Estetika visual itu penting, tapi user experience adalah segalanya. Saya membangun produk digital yang tidak sekadar tampil modern, melainkan juga responsif, fast-loading, dan dirancang untuk memecahkan masalah penggunanya.
            </p>
          </motion.div>

          <motion.div
            variants={staggerReveal}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-1 divide-y divide-hairline border-y border-hairline md:grid-cols-3 md:divide-x md:divide-y-0"
          >
            {pillars.map((pillar) => (
              <motion.div
                key={pillar.num}
                variants={scrollReveal}
                className="space-y-4 py-6 md:px-6 md:first:pl-0 md:last:pr-0"
              >
                <div className="display-title text-xl text-ink">{pillar.num}</div>
                <h3 className="font-serif-editorial text-2xl text-ink">{pillar.title}</h3>
                <div className="meta-label">{pillar.subtitle}</div>
                <p className="font-sans-body text-sm leading-relaxed text-ink/75">
                  {pillar.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>

          <div className="flex flex-col justify-between gap-6 border-t border-hairline pt-8 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <div className="font-serif-editorial text-xl text-ink">
                Pengalaman di PT. Posananta &amp; Kampus UPJ
              </div>
              <div className="font-sans-body text-xs text-ink/70">
                Riwayat pekerjaan, organisasi kemahasiswaan, dan rekam jejak formal.
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('experience')}
              className="button-primary self-start sm:self-auto"
            >
              Tinjau Timeline CV &rarr;
            </button>
          </div>
        </div>
      </section>

      <section className="ink-field py-20 md:py-28">
        <motion.div
          variants={scrollReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="page-container max-w-4xl space-y-6 text-center"
        >
          <p className="eyebrow">04 — Kontak &amp; Kolaborasi</p>
          <h2 className="display-title text-4xl text-ink sm:text-6xl">
            Punya ide proyek atau mau <span className="text-accent">ngobrol santai</span>?
          </h2>
          <p className="font-sans-body mx-auto max-w-2xl text-base leading-relaxed text-ink/70 sm:text-lg">
            Terbuka untuk tawaran kerja sama, lowongan front-end developer, proyek UI/UX, atau sekadar sharing seputar web development.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="button-primary"
            >
              Hubungi Saya &rarr;
            </button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
