import { motion, useReducedMotion } from 'framer-motion';
import { Play, X } from 'lucide-react';
import useModalFocus from '../lib/useModalFocus';
import { easeOut } from '../lib/motion';

export default function ShowreelModal({ onClose, onNavigate }) {
  const { panelRef, closeRef } = useModalFocus(onClose);
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      data-lenis-prevent
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduceMotion ? undefined : { opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.24, ease: 'easeOut' }}
      className="fixed inset-0 z-[70] overflow-y-auto overscroll-contain bg-ink/40 p-4 backdrop-blur-sm sm:p-6 md:p-10"
    >
      <button type="button" onClick={onClose} className="fixed inset-0 h-full w-full cursor-default" aria-label="Tutup intro" tabIndex={-1} />

      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="showreel-modal-title"
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.97 }}
        transition={{ duration: reduceMotion ? 0 : 0.34, ease: easeOut }}
        className="modal-panel-light relative z-10 mx-auto my-8 overflow-hidden"
      >
        <div className="flex items-center justify-between gap-4 border-b border-line bg-surface px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-peach px-3 py-1 text-xs font-bold text-ink">Intro</span>
            <h2 id="showreel-modal-title" className="display-heading text-xl text-ink">Fayed Yamani</h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line text-ink transition-all duration-200 hover:rotate-90 hover:border-ink"
            aria-label="Tutup intro"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <div className="flex aspect-video w-full flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-line-strong bg-canvas p-6 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-sage text-ink">
              <Play size={22} className="ml-0.5 fill-current" aria-hidden="true" />
            </span>
            <p className="display-heading text-2xl text-ink sm:text-3xl">Video Intro Segera Hadir</p>
            <p className="max-w-md text-sm leading-relaxed text-muted">
              Cuplikan proses desain Figma hingga implementasi React sedang disiapkan. Sementara itu, Anda dapat meninjau seluruh proyek pilihan langsung di portofolio ini.
            </p>
          </div>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <p className="max-w-lg text-sm leading-relaxed text-muted">
              Empat studi kasus lengkap dan riwayat pengalaman sudah tersedia untuk dijelajahi.
            </p>
            <button type="button" onClick={onNavigate} className="spotlight btn-dark-pill self-start">
              Lihat Proyek
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
