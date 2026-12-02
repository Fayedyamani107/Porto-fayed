import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check, Copy, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import logoMark from '../assets/logo-fayed.png';
import { accordionContent, easeOut } from '../lib/motion';
import ContactForm from './ContactForm';
import Magnetic from './Magnetic';
import SplitHeading from './SplitHeading';
import { FigmaIcon, GitHubIcon, LinkedInIcon, SparkAccent } from './HandDoodle';

const footerLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer({ onNavigate }) {
  const { profile } = portfolioData;
  const [contactOpen, setContactOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const reduceMotion = useReducedMotion();

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email);
      } else {
        const field = document.createElement('textarea');
        field.value = profile.email;
        field.setAttribute('readonly', '');
        field.style.position = 'fixed';
        field.style.opacity = '0';
        document.body.appendChild(field);
        field.select();
        document.execCommand('copy');
        field.remove();
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const socialItems = [
    { name: 'GitHub', href: 'https://github.com/Fayedyamani107', icon: GitHubIcon },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/fayed-yamani-40a9043b8/', icon: LinkedInIcon },
    { name: 'Figma', href: 'https://www.figma.com/design/3xuMIXDkboOZYWLgeKlQE3/AyoBelajar?t=bF79WTrYHZ9eivr0-0', icon: FigmaIcon },
    { name: 'Email', href: `mailto:${profile.email}`, icon: Mail },
  ];

  return (
    <footer id="contact" data-parallax-scene className="relative z-10 scroll-mt-24 pt-6 pb-12">
      <div className="page-container space-y-10">
        {/* Sage CTA Banner */}
        <div data-reveal>
          <div data-scroll-scale>
            <div className="relative overflow-hidden rounded-[30px] border border-line bg-sage px-6 py-8 shadow-[0_18px_40px_-24px_rgba(24,27,34,0.14)] sm:px-10 sm:py-11">
              <div className="relative z-10 grid items-center gap-6 lg:grid-cols-[0.8fr_2fr_0.9fr]">
                {/* Left visual card using existing project preview & logo */}
                <div className="hidden overflow-hidden rounded-2xl border border-line bg-surface/85 p-3 shadow-sm lg:block">
                  <div data-image-reveal className="relative aspect-[4/3] overflow-hidden rounded-xl bg-surface-2">
                    <div data-parallax-image className="parallax-media">
                      <img
                        src="/projects/inspira.png"
                        alt="Cuplikan desain Inspira"
                        width="240"
                        height="180"
                        loading="lazy"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  </div>
                </div>

                {/* Center Copy + CTA */}
                <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                  <div className="max-w-lg space-y-2.5">
                    <div className="inline-flex items-center gap-3">
                      <span className="eyebrow text-ink/70">Let&apos;s Work Together</span>
                      <span className="h-px w-8 bg-ink/30" aria-hidden="true" />
                    </div>
                    <SplitHeading
                      text="Have a Project in Mind?"
                      className="display-heading text-3xl text-ink sm:text-4xl"
                    />
                    <p className="text-sm leading-relaxed text-ink/75">
                      Terbuka untuk kerja sama proyek web, kebutuhan desain UI/UX, atau peluang front-end developer.
                    </p>
                  </div>

                  <div className="relative shrink-0">
                    <SparkAccent className="animate-float-gentle absolute -right-3 -top-5 h-6 w-6 text-ink/70" />
                    <Magnetic strength={0.22} max={10}>
                      <button
                        type="button"
                        onClick={() => setContactOpen((prev) => !prev)}
                        aria-expanded={contactOpen}
                        aria-controls="contact-drawer-panel"
                        className="spotlight btn-dark-pill group/cta whitespace-nowrap"
                      >
                        <span>{contactOpen ? 'Tutup Formulir' : 'Get In Touch'}</span>
                        <ArrowRight
                          size={15}
                          className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:translate-x-1"
                          aria-hidden="true"
                        />
                      </button>
                    </Magnetic>
                  </div>
                </div>

                {/* Right handwritten note */}
                <div className="animate-float-reverse hidden text-right lg:block">
                  <p className="font-script-note -rotate-3 text-xl text-ink/75">
                    Great Ideas Start<br />with a Conversation
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Expandable Interactive Contact Form & Details */}
        <AnimatePresence initial={false}>
          {contactOpen && (
            <motion.div
              id="contact-drawer-panel"
              initial={reduceMotion ? false : accordionContent.collapsed}
              animate={accordionContent.open}
              exit={reduceMotion ? { opacity: 0 } : accordionContent.exit}
              className="overflow-hidden"
            >
              <div className="grid gap-8 rounded-[26px] border border-line bg-surface p-6 shadow-sm sm:p-9 lg:grid-cols-2">
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <img src={logoMark} alt="" width="40" height="40" className="h-10 w-10 object-contain" />
                    <div>
                      <p className="display-heading text-xl text-ink">{profile.name}</p>
                      <p className="text-xs font-medium text-muted">{profile.role}</p>
                    </div>
                  </div>

                  <div>
                    <span className="eyebrow block">Email</span>
                    <a
                      href={`mailto:${profile.email}`}
                      className="mt-1 block break-all text-lg font-bold text-ink transition-colors hover:text-tan"
                    >
                      {profile.email}
                    </a>
                    <button type="button" onClick={handleCopyEmail} className="btn-light-pill mt-3" aria-live="polite">
                      <AnimatePresence mode="wait" initial={false}>
                        {copied ? (
                          <motion.span
                            key="copied"
                            initial={reduceMotion ? false : { opacity: 0, scale: 0.85 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={reduceMotion ? undefined : { opacity: 0, scale: 0.85 }}
                            transition={{ duration: 0.16, ease: easeOut }}
                            className="inline-flex items-center gap-2"
                          >
                            <Check size={14} className="text-[#2F9E44]" aria-hidden="true" />
                            <span>Email Disalin</span>
                          </motion.span>
                        ) : (
                          <motion.span
                            key="copy"
                            initial={reduceMotion ? false : { opacity: 0, scale: 0.85 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={reduceMotion ? undefined : { opacity: 0, scale: 0.85 }}
                            transition={{ duration: 0.16, ease: easeOut }}
                            className="inline-flex items-center gap-2"
                          >
                            <Copy size={14} aria-hidden="true" />
                            <span>Salin Email</span>
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </button>
                  </div>

                  <div>
                    <span className="eyebrow block">Lokasi</span>
                    <p className="mt-1 text-sm font-medium text-ink">{profile.location}</p>
                  </div>

                  <div>
                    <span className="eyebrow block">Resume</span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {profile.resumes.map((resume) => (
                        <a
                          key={resume.href}
                          href={resume.href}
                          download={resume.download}
                          className="btn-light-pill"
                        >
                          {resume.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="display-heading text-2xl text-ink">Kirim Pesan</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    Formulir membuka aplikasi email Anda dengan pesan yang sudah terisi.
                  </p>
                  <div className="mt-5">
                    <ContactForm />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Clean Editorial Bottom Bar */}
        <div className="flex flex-col gap-6 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5">
              <img src={logoMark} alt="" width="28" height="28" className="h-7 w-7 object-contain" />
              <span className="display-heading text-xl text-ink">
                Fayed<span className="text-tan">.</span>
              </span>
            </div>
            <p className="text-xs text-muted">
              Merancang antarmuka web yang bersih, tenang, dan bernyawa.
            </p>
          </div>

          <nav aria-label="Navigasi footer" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {footerLinks.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate(item.id);
                }}
                className="footer-link text-xs font-medium text-muted transition-colors hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col items-start gap-3 md:items-end">
            <div className="flex items-center gap-2">
              {socialItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Magnetic key={item.name} strength={0.25} max={7}>
                    <a
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      aria-label={item.name}
                      className="social-circle h-9 w-9"
                    >
                      <Icon size={14} aria-hidden="true" />
                    </a>
                  </Magnetic>
                );
              })}
            </div>
            <p className="text-[11px] text-muted">
              © 2026 {profile.name}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
