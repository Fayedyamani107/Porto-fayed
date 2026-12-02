import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { scrollReveal, staggerReveal, viewportOnce } from '../lib/motion';

const stack = [
  { label: 'React & React 19', group: 'Engineering' },
  { label: 'JavaScript (ES6+)', group: 'Engineering' },
  { label: 'Tailwind CSS', group: 'Engineering' },
  { label: 'Vite & Build Tooling', group: 'Engineering' },
  { label: 'Node.js', group: 'Backend' },
  { label: 'Go', group: 'Backend' },
  { label: 'Python', group: 'Data & Research' },
  { label: 'PHP & MySQL', group: 'Full Stack' },
  { label: 'Git & GitHub Workflow', group: 'Workflow' },
  { label: 'Web Performance & SEO', group: 'Engineering' },
  { label: 'Figma', group: 'Design' },
  { label: 'UI/UX Interface Design', group: 'Design' },
  { label: 'Design Systems & Token Architecture', group: 'Design' },
  { label: 'Wireframing & High-Fidelity Prototyping', group: 'Design' },
  { label: 'Micro-interactions & Motion Principles', group: 'Motion' },
];

export default function StackStrip() {
  const { profile, skills } = portfolioData;

  return (
    <section id="stack" className="section-space rule-top scroll-mt-24">
      <div className="page-container space-y-8">
        <motion.div
          variants={scrollReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col justify-between gap-5 md:flex-row md:items-end"
        >
          <div className="space-y-3">
            <p className="eyebrow">01 — Keahlian &amp; Perangkat</p>
            <h2 className="serif-display text-4xl text-ink sm:text-6xl">
              Alat &amp; Kapabilitas <em className="text-ink/55">Spesifik</em>
            </h2>
          </div>
          <p className="mono-meta max-w-xs text-muted">Geser untuk melihat seluruh tumpukan teknologi</p>
        </motion.div>

        <motion.div
          variants={staggerReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 xl:-mx-12 xl:px-12"
        >
          {stack.map((item, index) => (
            <motion.div key={item.label} variants={scrollReveal} className="tile w-[205px] shrink-0 snap-start sm:w-[230px]">
              <div className="flex min-w-0 flex-col gap-2">
                <span className="mono-meta text-accent/70">{String(index + 1).padStart(2, '0')}</span>
                <span className="text-sm font-medium leading-snug text-ink">{item.label}</span>
              </div>
              <span className="mono-meta shrink-0 self-start text-muted">{item.group}</span>
            </motion.div>
          ))}
        </motion.div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-hairline pt-6">
          <span className="mono-meta text-muted">Kolaborasi • {profile.availability}</span>
          {skills.soft.map((item) => (
            <span key={item} className="tag normal-case">{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
