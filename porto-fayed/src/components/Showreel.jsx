import AssetSlot from './AssetSlot';
import Doodle from './Doodle';

export default function Showreel({ onOpen }) {
  return (
    <section id="showreel" className="section-block pt-0">
      <div className="page-container" data-reveal>
        <div data-scroll-scale>
          <AssetSlot
            slot="showreel-poster"
            label="Poster showreel"
            className="showreel-banner p-6 sm:p-9 md:p-12"
          >
            <div data-scroll-parallax="-26" className="pointer-events-none absolute right-8 top-6 md:right-16 md:top-10">
              <Doodle name="bolt" color="yellow" size={72} className="animate-float-gentle rotate-12" />
            </div>
            <div data-scroll-parallax="24" className="pointer-events-none absolute bottom-6 right-1/3">
              <Doodle name="star" color="lime" size={38} className="animate-float-reverse -rotate-12" />
            </div>

            <div className="relative z-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="eyebrow text-canvas/70">02 — Showreel</p>
                <h2 className="display-line mt-3 text-[clamp(2.8rem,8vw,5.5rem)] text-ink">
                  Design. Code. <span className="display-outline">Repeat.</span>
                </h2>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-ink/80 sm:text-base">
                  Cuplikan cara saya merancang, memecah, lalu membangun antarmuka menjadi kode yang nyata.
                </p>
              </div>

              <button
                type="button"
                onClick={onOpen}
                className="btn-dark group self-start whitespace-nowrap md:self-auto"
              >
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-125 group-hover:text-lime"
                >
                  ▶
                </span>
                Putar Showreel
              </button>
            </div>
          </AssetSlot>
        </div>
      </div>
    </section>
  );
}
