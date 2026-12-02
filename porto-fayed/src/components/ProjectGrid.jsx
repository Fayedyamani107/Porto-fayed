import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { accordionContent } from '../lib/motion';
import { BurstTicks } from './HandDoodle';
import ProjectCard from './ProjectCard';
import SplitHeading from './SplitHeading';

export default function ProjectGrid({ onSelectProject }) {
  const { projects, legacyProjects } = portfolioData;
  const [showAll, setShowAll] = useState(false);
  const reduceMotion = useReducedMotion();

  const primaryProjects = projects.slice(0, 3);
  const extraFeatured = projects.slice(3);

  return (
    <section id="projects" data-parallax-scene className="section-block">
      <div className="page-container space-y-8">
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Featured Work</p>
            <div className="mt-2 flex items-center gap-2">
              <SplitHeading
                text="Selected Projects"
                className="display-heading text-3xl sm:text-5xl"
              />
              <span data-parallax="18" aria-hidden="true" className="flex shrink-0">
                <BurstTicks className="h-6 w-7 text-tan" />
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            aria-expanded={showAll}
            aria-controls="project-archive"
            className="inline-flex items-center gap-2 self-start text-sm font-semibold text-ink transition-colors hover:text-tan sm:self-auto"
          >
            <span>
              {showAll ? 'Tampilkan Ringkas' : `Lihat Semua Proyek (${projects.length + legacyProjects.length})`}
            </span>
            <ArrowRight
              size={15}
              className={`transition-transform duration-300 ${showAll ? '-rotate-90' : ''}`}
              aria-hidden="true"
            />
          </button>
        </header>

        <div
          data-reveal-stagger
          data-stagger="0.09"
          className="grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {primaryProjects.map((project) => (
            <ProjectCard key={project.id} project={project} onSelect={onSelectProject} />
          ))}
        </div>

        <AnimatePresence initial={false}>
          {showAll && (
            <motion.div
              id="project-archive"
              initial={reduceMotion ? false : accordionContent.collapsed}
              animate={accordionContent.open}
              exit={reduceMotion ? { opacity: 0 } : accordionContent.exit}
              className="overflow-hidden"
            >
              <div className="grid grid-cols-1 gap-6 pt-2 md:grid-cols-3">
                {extraFeatured.map((project) => (
                  <ProjectCard key={project.id} project={project} onSelect={onSelectProject} />
                ))}

                {legacyProjects.map((archive) => (
                  <article
                    key={archive.id}
                    className="editorial-card flex h-full flex-col justify-between p-5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-surface-2 px-3 py-1 text-[11px] font-semibold text-muted">
                          Arsip Proyek
                        </span>
                        <span className="text-xs font-medium text-muted">
                          {archive.techStack.slice(0, 2).join(' · ')}
                        </span>
                      </div>
                      <h3 className="display-heading mt-4 text-xl font-bold text-ink">
                        {archive.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {archive.description}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                      {archive.liveUrl ? (
                        <a
                          href={archive.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink hover:text-tan"
                        >
                          <span>{archive.note}</span>
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="text-xs text-muted">{archive.displayUrl}</span>
                      )}
                      <div className="flex flex-wrap gap-1">
                        {archive.techStack.slice(0, 2).map((tech) => (
                          <span key={tech} className="chip-soft">{tech}</span>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
