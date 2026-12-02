import { ArrowRight } from 'lucide-react';
import TiltCard from './TiltCard';

export default function ProjectCard({ project, onSelect }) {
  return (
    <TiltCard
      data-reveal-item
      className="editorial-card group relative flex h-full flex-col overflow-hidden p-3.5"
    >
      <span className="tilt-glare" aria-hidden="true" />

      <div
        data-image-reveal
        className="relative aspect-[16/10] overflow-hidden rounded-[16px] bg-surface-2"
      >
        {project.image ? (
          <div data-parallax-image className="parallax-media">
            <img
              src={project.image}
              alt={project.imageAlt || `Visual proyek ${project.title}`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
            />
          </div>
        ) : (
          <div className="flex h-full flex-col justify-between bg-sage/60 p-5">
            <span className="eyebrow text-ink/70">{project.year || 'Arsip'}</span>
            <div>
              <span className="display-heading text-2xl text-ink">{project.title}</span>
            </div>
          </div>
        )}

        <span
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/15 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          aria-hidden="true"
        />
      </div>

      <div className="pointer-events-none relative z-[2] flex flex-1 items-end justify-between gap-3 px-1.5 pt-4 pb-1">
        <div className="min-w-0">
          <h3 className="display-heading truncate text-lg font-bold text-ink transition-colors group-hover:text-tan">
            {project.title}
          </h3>
          <p className="mt-0.5 truncate text-xs font-medium text-muted">
            {project.category || project.displayUrl}
          </p>
        </div>

        <span className="circle-arrow-btn shrink-0" aria-hidden="true">
          <ArrowRight size={15} />
        </span>
      </div>

      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`Lihat studi kasus ${project.title}`}
        className="absolute inset-0 z-[3] rounded-[22px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        <span className="sr-only">Lihat studi kasus {project.title}</span>
      </button>
    </TiltCard>
  );
}
