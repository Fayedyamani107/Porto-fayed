import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ExternalLink, X } from 'lucide-react';
import { easeOut } from '../lib/motion';
import useModalFocus from '../lib/useModalFocus';

export default function ProjectDetailModal({ project, onClose }) {
  const { panelRef, closeRef } = useModalFocus(onClose);
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      data-lenis-prevent
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduceMotion ? undefined : { opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.24, ease: 'easeOut' }}
      className="fixed inset-0 z-[60] overflow-y-auto overscroll-contain bg-ink/40 p-4 backdrop-blur-sm sm:p-6 md:p-10"
    >
      <button type="button" onClick={onClose} className="fixed inset-0 h-full w-full cursor-default" aria-label="Tutup detail proyek" tabIndex={-1} />

      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.97 }}
        transition={{ duration: reduceMotion ? 0 : 0.36, ease: easeOut }}
        className="modal-panel-light relative z-10 mx-auto my-8 overflow-hidden"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-surface/95 px-6 py-4 backdrop-blur-sm">
          <div className="flex min-w-0 flex-wrap items-center gap-3">
            <span className="rounded-full bg-peach px-3 py-1 text-xs font-bold text-ink">{project.num}</span>
            <span className="eyebrow">{project.category}</span>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line text-ink transition-all duration-200 hover:rotate-90 hover:border-ink"
            aria-label="Tutup detail"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-8 p-6 sm:p-8">
          <div className="space-y-2.5">
            <h2 id="project-modal-title" className="display-heading text-3xl text-ink sm:text-4xl">
              {project.title}
            </h2>
            <p className="text-base font-medium leading-relaxed text-muted sm:text-lg">
              {project.tagline}
            </p>
          </div>

          {project.image && (
            <div className="overflow-hidden rounded-2xl border border-line bg-surface-2">
              <img
                src={project.image}
                alt={project.imageAlt || `Pratinjau ${project.title}`}
                className="max-h-[340px] w-full object-cover object-top"
              />
            </div>
          )}

          <div className="grid grid-cols-2 gap-4 rounded-2xl border border-line bg-canvas/70 p-4 sm:grid-cols-4">
            <div className="min-w-0">
              <span className="eyebrow block">Peran</span>
              <span className="mt-1 block text-xs font-semibold leading-snug text-ink">{project.role}</span>
            </div>
            <div>
              <span className="eyebrow block">Tahun</span>
              <span className="mt-1 block text-xs font-semibold text-ink">{project.year}</span>
            </div>
            <div className="min-w-0">
              <span className="eyebrow block">Klien / Lingkup</span>
              <span className="mt-1 block break-words text-xs font-semibold leading-snug text-ink">{project.client}</span>
            </div>
            <div className="min-w-0">
              <span className="eyebrow block">Tautan</span>
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 break-all text-xs font-semibold text-tan hover:underline"
                >
                  <span className="truncate">{project.displayUrl || 'Kunjungi Situs'}</span>
                  <ExternalLink size={11} className="shrink-0" aria-hidden="true" />
                </a>
              ) : (
                <span className="mt-1 block text-xs font-semibold text-ink">Produksi / Selesai</span>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-sage/60 p-5">
            <span className="eyebrow text-ink">Dampak &amp; Hasil Evaluasi</span>
            <p className="mt-2 text-sm leading-relaxed text-ink/85 sm:text-base">{project.impact}</p>
          </div>

          <div className="space-y-3">
            <h3 className="display-heading text-xl text-ink">Konteks &amp; Tantangan</h3>
            <p className="text-sm leading-loose text-muted sm:text-base">{project.context}</p>
            <p className="text-sm leading-loose text-muted sm:text-base">{project.summary}</p>
          </div>

          <div className="space-y-3">
            <h3 className="display-heading text-xl text-ink">Solusi &amp; Intervensi Desain</h3>
            <div className="space-y-2.5">
              {project.solutions.map((solution, index) => (
                <motion.div
                  key={solution}
                  initial={reduceMotion ? false : { opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.35, delay: 0.08 + index * 0.05, ease: easeOut }}
                  className="flex items-start gap-4 rounded-2xl border border-line bg-canvas/60 p-4"
                >
                  <span className="font-mono text-sm font-bold text-tan">{String(index + 1).padStart(2, '0')}</span>
                  <p className="text-sm leading-relaxed text-muted sm:text-base">{solution}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="eyebrow">Pustaka &amp; Arsitektur Teknis</h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span key={tech} className="chip-soft">{tech}</span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
            <button type="button" onClick={onClose} className="spotlight spotlight-light btn-light-pill">
              <ArrowLeft size={14} aria-hidden="true" />
              <span>Kembali ke Proyek</span>
            </button>

            <div className="flex flex-wrap gap-2.5">
              {project.alternateUrl && (
                <a href={project.alternateUrl} target="_blank" rel="noopener noreferrer" className="btn-light-pill">
                  {project.alternateLabel}
                </a>
              )}
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="spotlight btn-dark-pill">
                  <span>Buka {project.displayUrl || 'Situs'}</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
