import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './lib/gsapSetup';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SectionRail from './components/SectionRail';
import Marquee from './components/Marquee';
import About from './components/About';
import SkillsRow from './components/SkillsRow';
import ProjectGrid from './components/ProjectGrid';
import ExperienceInsights from './components/ExperienceInsights';
import Footer from './components/Footer';
import ProjectDetailModal from './components/ProjectDetailModal';
import ShowreelModal from './components/ShowreelModal';
import initLayeredParallax from './lib/parallax';

const marqueeItems = [
  'UI/UX Design',
  'React & React 19',
  'Tailwind CSS',
  'Figma Prototyping',
  'Design Systems',
  'Web Performance',
  'Motion Design',
  'Node.js',
  'Accessibility',
];

const navSections = ['home', 'about', 'services', 'projects', 'experience', 'contact'];
const headerOffset = -84;
const scrollDuration = 1.2;
const smoothEase = (t) => (t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2);

export default function App() {
  const shellRef = useRef(null);
  const lenisRef = useRef(null);
  const nativeScrollRef = useRef(0);
  const [modalProject, setModalProject] = useState(null);
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => () => window.cancelAnimationFrame(nativeScrollRef.current), []);

  const animateNativeScroll = useCallback((destination, duration, easing) => {
    window.cancelAnimationFrame(nativeScrollRef.current);
    const start = window.scrollY;
    const distance = destination - start;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / (duration * 1000), 1);
      window.scrollTo(0, start + distance * easing(progress));
      if (progress < 1) nativeScrollRef.current = window.requestAnimationFrame(step);
    };

    nativeScrollRef.current = window.requestAnimationFrame(step);
  }, []);

  const handleMenuOpenChange = useCallback((open) => {
    if (open) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, []);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const handlePointerMove = (event) => {
      const target = event.target.closest?.('.spotlight');
      if (!target) return;
      const rect = target.getBoundingClientRect();
      target.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
      target.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
    };

    document.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => document.removeEventListener('pointermove', handlePointerMove);
  }, []);

  useEffect(() => {
    const handleNativeScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleNativeScroll, { passive: true });
    handleNativeScroll();

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      return () => window.removeEventListener('scroll', handleNativeScroll);
    }

    const lenis = new Lenis({
      lerp: 0.06,
      smoothWheel: true,
      syncTouch: false,
      touchMultiplier: 1.1,
      wheelMultiplier: 0.92,
      autoRaf: false,
      prevent: (node) => Boolean(node.closest?.('[data-lenis-prevent]')),
    });

    lenisRef.current = lenis;
    const handleScroll = ({ scroll }) => {
      setScrolled(scroll > 24);
      ScrollTrigger.update();
    };
    const tick = (time) => lenis.raf(time * 1000);

    lenis.on('scroll', handleScroll);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context((self) => {
      self.selector('[data-reveal]').forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 34, scale: 0.985 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: element,
              start: 'top 87%',
              once: true,
            },
          },
        );
      });

      self.selector('[data-reveal-stagger]').forEach((container) => {
        const items = container.querySelectorAll('[data-reveal-item]');
        if (!items.length) return;
        const staggerDelay = Number(container.getAttribute('data-stagger')) || 0.08;
        gsap.fromTo(
          items,
          { autoAlpha: 0, y: 28, scale: 0.96 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.75,
            stagger: staggerDelay,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: container,
              start: 'top 86%',
              once: true,
            },
          },
        );
      });

      self.selector('[data-scroll-scale]').forEach((element) => {
        gsap.fromTo(
          element,
          { scale: 0.95, y: 22 },
          {
            scale: 1,
            y: 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 95%',
              end: 'top 45%',
              scrub: 1.15,
            },
          },
        );
      });

      self.selector('[data-image-reveal]').forEach((element) => {
        gsap.fromTo(
          element,
          { clipPath: 'inset(0 0 100% 0)', scale: 1.015 },
          {
            clipPath: 'inset(0 0 0% 0)',
            scale: 1,
            duration: 1.15,
            ease: 'power3.inOut',
            clearProps: 'clipPath,transform',
            scrollTrigger: {
              trigger: element,
              start: 'top 92%',
              once: true,
            },
          },
        );
      });

      initLayeredParallax(self.selector);
    }, shellRef);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);

    // Layout can change while accordions animate; debounce refresh so the
    // ResizeObserver does not force a full trigger recalculation every frame.
    let refreshTimer = 0;
    const scheduleRefresh = () => {
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(refresh, 160);
    };

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(scheduleRefresh) : null;
    if (shellRef.current && resizeObserver) {
      resizeObserver.observe(shellRef.current);
    }
    refresh();

    return () => {
      window.clearTimeout(refreshTimer);
      window.removeEventListener('scroll', handleNativeScroll);
      window.removeEventListener('load', refresh);
      resizeObserver?.disconnect();
      ctx.revert();
      lenis.off('scroll', handleScroll);
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (!navSections.includes(hash)) return;
    const target = document.getElementById(hash);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { immediate: true, offset: headerOffset });
    } else {
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY + headerOffset,
        behavior: 'auto',
      });
    }
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: [0, 0.25, 0.5] },
    );

    navSections.forEach((id) => {
      const target = document.getElementById(id);
      if (target) observer.observe(target);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (modalProject || showreelOpen) lenisRef.current?.stop();
    else lenisRef.current?.start();
  }, [modalProject, showreelOpen]);

  const scrollToSection = useCallback((id) => {
    const target = document.getElementById(id);
    if (!target) return;

    lenisRef.current?.start();
    const destination = target.getBoundingClientRect().top + window.scrollY + headerOffset;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: headerOffset, duration: scrollDuration, easing: smoothEase });
    } else if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.scrollTo({ top: destination, behavior: 'auto' });
    } else {
      animateNativeScroll(destination, scrollDuration, smoothEase);
    }

    const url = id === 'home' ? window.location.pathname : `#${id}`;
    window.history.replaceState(null, '', url);
  }, [animateNativeScroll]);

  const goToProjectsFromShowreel = useCallback(() => {
    setShowreelOpen(false);
    window.setTimeout(() => scrollToSection('projects'), 80);
  }, [scrollToSection]);

  return (
    <div ref={shellRef} className="relative flex min-h-screen flex-col bg-canvas text-ink">
      <div className="grain-overlay" aria-hidden="true" />
      <Navbar
        activeSection={activeSection}
        onNavigate={scrollToSection}
        scrolled={scrolled}
        onMenuOpenChange={handleMenuOpenChange}
      />
      <SectionRail activeSection={activeSection} onNavigate={scrollToSection} />

      <main className="relative z-10 flex-1">
        <Hero onNavigate={scrollToSection} onOpenShowreel={() => setShowreelOpen(true)} />
        <Marquee items={marqueeItems} />
        <About />
        <SkillsRow />
        <ProjectGrid onSelectProject={setModalProject} />
        <ExperienceInsights />
      </main>

      <Footer onNavigate={scrollToSection} />

      <AnimatePresence>
        {modalProject && (
          <ProjectDetailModal
            key={modalProject.id}
            project={modalProject}
            onClose={() => setModalProject(null)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showreelOpen && (
          <ShowreelModal
            onClose={() => setShowreelOpen(false)}
            onNavigate={goToProjectsFromShowreel}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
