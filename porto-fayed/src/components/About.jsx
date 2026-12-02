import { Download, Award, FolderCheck, GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import CountUp from './CountUp';
import Magnetic from './Magnetic';
import SplitHeading from './SplitHeading';
import { SparkAccent } from './HandDoodle';

export default function About() {
  const { profile, publication } = portfolioData;

  const highlights = [
    {
      value: '04+',
      label: 'Proyek Pilihan & Studi Kasus',
      icon: FolderCheck,
      bg: 'bg-sage text-ink',
    },
    {
      value: publication.metrics[0].value,
      label: 'Akurasi Riset ICUSME 2026',
      icon: Award,
      bg: 'bg-peach text-ink',
    },
    {
      value: '3.05',
      label: 'IPK Teknik Informatika UPJ',
      icon: GraduationCap,
      bg: 'bg-sky text-ink',
    },
  ];

  return (
    <section id="about" data-parallax-scene className="section-block">
      <div className="page-container">
        <div
          data-reveal
          className="relative rounded-[30px] border border-line bg-surface p-6 shadow-[0_18px_46px_-26px_rgba(24,27,34,0.12)] sm:p-10 lg:p-12"
        >
          <div className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr_0.92fr] lg:gap-10">
            {/* Left: Grayscale Portrait with soft sage frame */}
            <div className="relative mx-auto w-full max-w-[270px]">
              <div
                aria-hidden="true"
                data-parallax="30"
                className="absolute -bottom-3 -left-3 h-40 w-40 rounded-[38%_62%_50%_50%/50%_40%_60%_50%] bg-sage/90"
              />
              <SparkAccent className="animate-float-gentle absolute -left-5 top-8 h-6 w-6 -rotate-45 text-ink/70" />
              <div className="group relative z-10 overflow-hidden rounded-2xl border border-line bg-surface-2">
                <div data-image-reveal className="relative aspect-[4/4.5] overflow-hidden">
                  <div data-parallax-image className="parallax-media">
                    <img
                      src="/fayed.jpg"
                      alt={`Potret ${profile.name}`}
                      width="382"
                      height="430"
                      loading="lazy"
                      className="h-full w-full object-cover object-[center_20%] grayscale transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:grayscale-0"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Center: About Story & Resume CTA */}
            <div className="space-y-4">
              <div className="inline-flex items-center gap-3">
                <span className="eyebrow">About Me</span>
                <span className="h-px w-8 bg-ink/30" aria-hidden="true" />
              </div>

              <SplitHeading
                text="Mengubah Ide Menjadi Pengalaman Bermakna"
                className="display-heading text-3xl leading-tight sm:text-4xl"
                wordClassName="leading-tight"
              />

              <p className="text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                {profile.fullBio[0]}
              </p>
              <p className="text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                {profile.fullBio[2]}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Magnetic strength={0.2} max={9}>
                  <a
                    href={profile.resumes[0].href}
                    download={profile.resumes[0].download}
                    className="spotlight btn-dark-pill"
                  >
                    <Download size={15} aria-hidden="true" />
                    <span>Download Resume</span>
                  </a>
                </Magnetic>
                <a
                  href={profile.resumes[1].href}
                  download={profile.resumes[1].download}
                  className="spotlight spotlight-light btn-light-pill"
                >
                  <span>Resume (ID)</span>
                </a>
              </div>
            </div>

            {/* Right: 3 Stacked Metric Cards */}
            <div className="relative space-y-3.5">
              <div data-reveal-stagger data-stagger="0.08" className="space-y-3.5">
                {highlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      data-reveal-item
                      className="sheen-card group flex items-center gap-4 rounded-2xl border border-line bg-canvas/70 px-4 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:bg-surface"
                    >
                      <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.bg}`}>
                        <Icon size={20} aria-hidden="true" />
                      </span>
                      <div>
                        <CountUp
                          value={item.value}
                          className="display-heading block text-xl font-bold leading-none text-ink"
                        />
                        <div className="mt-1 text-xs font-medium text-muted">
                          {item.label}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="font-script-note pt-1 text-right text-lg text-ink/70 sm:pr-2">
                Design A Better You
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
