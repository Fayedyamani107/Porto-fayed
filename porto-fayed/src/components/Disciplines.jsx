import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { scrollReveal, staggerReveal, viewportOnce } from '../lib/motion';

function DisciplineCard({ label, code, description, items }) {
  return (
    <div className="card flex h-full flex-col gap-6 p-6 sm:p-8">
      <div className="flex items-start justify-between gap-4 border-b border-hairline pb-5">
        <div className="space-y-2">
          <h3 className="serif-display text-3xl text-ink sm:text-4xl">{label}</h3>
          <p className="max-w-md text-sm leading-relaxed text-muted">{description}</p>
        </div>
        <span className="mono-meta shrink-0 text-accent/80">{code}</span>
      </div>
      <ul className="grid flex-1 content-start gap-x-5 gap-y-2 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2 border-b border-hairline pb-2 text-sm leading-snug text-ink/75">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-accent" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Disciplines({ onNavigate }) {
  const { profile, pillars, skills, education } = portfolioData;

  return (
    <section id="approach" className="section-space rule-top scroll-mt-24">
      <div className="page-container space-y-10">
        <motion.div
          variants={scrollReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="max-w-4xl space-y-4"
        >
          <p className="eyebrow">03 — Prinsip &amp; Pola Pikir</p>
          <h2 className="serif-display text-4xl text-ink sm:text-6xl">
            Prinsip <em className="font-normal text-ink/55">Desain &amp; Coding</em>.
          </h2>
          <p className="text-base leading-relaxed text-muted sm:text-lg">
            Bagi saya, desain dan coding itu saling melengkapi. Desain menentukan bagaimana sebuah produk terasa dan dinikmati pengguna, sedangkan kode menjamin semuanya berjalan mulus, cepat, dan responsif di berbagai perangkat.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <DisciplineCard
            label="UI/UX Design"
            code="[ DIS ]"
            description="Merancang sistem visual, hierarki, dan pengalaman yang nyaman dipakai sebelum satu baris kode ditulis."
            items={skills.design}
          />
          <DisciplineCard
            label="Front-End Engineering"
            code="[ DEV ]"
            description="Menerjemahkan rancangan menjadi antarmuka semantik, responsif, dan siap dikembangkan lebih lanjut."
            items={skills.engineering}
          />
        </div>

        <motion.div
          variants={scrollReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid gap-6 border-y border-hairline py-8 lg:grid-cols-12 lg:items-center"
        >
          <blockquote className="serif-display text-2xl leading-snug text-ink/75 sm:text-3xl lg:col-span-8">
            {profile.quote}
          </blockquote>
          <div className="space-y-2 lg:col-span-4">
            <span className="meta-label">Latar Belakang Akademis</span>
            <p className="font-serif text-xl text-ink">{education[0].institution}</p>
            <p className="text-sm leading-relaxed text-muted">{education[0].description}</p>
          </div>
        </motion.div>

        <div className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h3 className="serif-display text-3xl text-ink sm:text-4xl">Prinsip &amp; Nilai Kerja</h3>
            <span className="mono-meta text-muted">{pillars.length} prinsip</span>
          </div>

          <motion.div
            variants={staggerReveal}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-1 divide-y divide-hairline border-y border-hairline md:grid-cols-3 md:divide-x md:divide-y-0"
          >
            {pillars.map((pillar) => (
              <motion.div key={pillar.num} variants={scrollReveal} className="space-y-3 py-6 md:px-6 md:first:pl-0 md:last:pr-0">
                <div className="flex items-center justify-between gap-3">
                  <span className="serif-display text-2xl text-accent">{pillar.num}</span>
                  <span className="meta-label">Nilai Fundamental</span>
                </div>
                <h4 className="font-serif text-2xl text-ink">{pillar.title}</h4>
                <span className="meta-label block">{pillar.subtitle}</span>
                <p className="text-sm leading-relaxed text-muted">{pillar.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div
          variants={scrollReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col justify-between gap-6 border-t border-hairline pt-8 sm:flex-row sm:items-center"
        >
          <span className="font-serif text-xl text-ink">
            Ingin melihat bagaimana prinsip ini diwujudkan dalam produk nyata?
          </span>
          <button type="button" onClick={() => onNavigate('projects')} className="button-primary self-start sm:self-auto">
            Jelajahi Proyek <span aria-hidden="true">→</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
