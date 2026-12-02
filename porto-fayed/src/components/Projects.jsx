import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { scrollReveal, viewportOnce } from '../lib/motion';
import ProjectCard from './ProjectCard';

const filters = [
  { id: 'ALL', label: 'Semua' },
  { id: 'DEV', label: 'Web Dev' },
  { id: 'DESIGN', label: 'UI/UX Craft' },
];

function matchesFilter(project, filter) {
  if (filter === 'ALL') return true;
  if (filter === 'DEV') return project.techStack.includes('React') || project.techStack.includes('PHP');
  if (filter === 'DESIGN') return project.techStack.includes('Figma') || project.techStack.includes('Design Tokens');
  return true;
}

export default function Projects({ onNavigate, onSelectProject }) {
  const { projects, legacyProjects } = portfolioData;
  const [filter, setFilter] = useState('ALL');
  const filtered = projects.filter((project) => matchesFilter(project, filter));

  return (
    <section id="projects" className="section-space rule-top scroll-mt-24">
      <div className="page-container space-y-10">
        <motion.div
          variants={scrollReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col justify-between gap-7 border-b border-hairline pb-8 md:flex-row md:items-end"
        >
          <div className="max-w-2xl space-y-4">
            <p className="eyebrow">02 — Selected Works (2024 — 2026)</p>
            <h2 className="serif-display text-4xl text-ink sm:text-6xl lg:text-7xl">
              Karya Pilihan <em className="font-normal text-accent">&amp; Studi Kasus</em>
            </h2>
            <p className="text-base leading-relaxed text-muted sm:text-lg">
              {projects.length} proyek terpilih dari 2024 hingga 2026, lengkap dengan purwarupa, tautan produksi, dan catatan keputusan desain.
            </p>
          </div>

          <div role="group" aria-label="Filter proyek" className="flex flex-wrap gap-x-5 gap-y-1">
            {filters.map((item) => {
              const count = projects.filter((project) => matchesFilter(project, item.id)).length;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  data-active={filter === item.id}
                  aria-pressed={filter === item.id}
                  className={`editorial-link mono-meta ${filter === item.id ? 'text-ink' : 'text-muted'}`}
                >
                  {item.id === 'ALL' ? `${item.label} (${count})` : item.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {filtered.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              featured={index === 0}
              onSelect={onSelectProject}
            />
          ))}
        </div>

        <motion.div
          variants={scrollReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="space-y-5 border-t border-hairline pt-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-2">
              <p className="eyebrow">Arsip Proyek</p>
              <h3 className="serif-display text-3xl text-ink sm:text-4xl">Catatan kerja sebelumnya</h3>
            </div>
            <span className="mono-meta text-muted">{legacyProjects.length} entri arsip</span>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {legacyProjects.map((project) => (
              <div key={project.id} className="card flex flex-col gap-3 p-5">
                <div className="flex items-start justify-between gap-3">
                  <h4 className="font-serif text-xl text-ink">{project.title}</h4>
                  <span className="mono-meta text-accent/70">Arsip</span>
                </div>
                <p className="text-sm leading-relaxed text-muted">{project.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="tag">{tech}</span>
                  ))}
                </div>
                {project.liveUrl ? (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="editorial-link mono-meta text-accent">
                    <span>{project.note}</span>
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                ) : (
                  <span className="mono-meta text-muted">{project.displayUrl}</span>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          variants={scrollReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col justify-between gap-6 rounded-[16px] border border-hairline bg-surface-raised p-6 sm:p-8 md:flex-row md:items-center"
        >
          <div className="space-y-2">
            <h3 className="font-serif text-2xl text-ink">Tertarik menguji studi kasus atau prototipe lainnya?</h3>
            <p className="text-sm leading-relaxed text-muted">
              Tersedia dokumentasi repositori privat dan eksplorasi desain di Figma berdasarkan permintaan.
            </p>
          </div>
          <button type="button" onClick={() => onNavigate('contact')} className="button-primary self-start whitespace-nowrap md:self-auto">
            Hubungi untuk Kolaborasi →
          </button>
        </motion.div>
      </div>
    </section>
  );
}
