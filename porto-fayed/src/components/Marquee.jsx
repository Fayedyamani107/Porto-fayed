import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function Marquee({ items, speed = 46, className = '' }) {
  const rootRef = useRef(null);
  const trackRef = useRef(null);
  const groups = [0, 1];

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    track.style.animation = 'none';

    const tween = gsap.to(track, {
      xPercent: -50,
      ease: 'none',
      duration: speed,
      repeat: -1,
    });

    let boost = 1;
    let paused = false;
    let lastScroll = window.scrollY;

    const tick = () => {
      const scroll = window.scrollY;
      const velocity = Math.abs(scroll - lastScroll);
      lastScroll = scroll;

      const target = paused ? 0 : 1 + Math.min(velocity / 14, 2.4);
      boost += (target - boost) * 0.1;
      tween.timeScale(Math.max(boost, 0.0001));
    };

    const pause = () => {
      paused = true;
    };
    const resume = () => {
      paused = false;
    };

    root.addEventListener('pointerenter', pause);
    root.addEventListener('pointerleave', resume);
    root.addEventListener('focusin', pause);
    root.addEventListener('focusout', resume);
    gsap.ticker.add(tick);

    return () => {
      root.removeEventListener('pointerenter', pause);
      root.removeEventListener('pointerleave', resume);
      root.removeEventListener('focusin', pause);
      root.removeEventListener('focusout', resume);
      gsap.ticker.remove(tick);
      tween.kill();
      track.style.animation = '';
    };
  }, [speed]);

  return (
    <div ref={rootRef} className={`marquee ${className}`} aria-hidden="true">
      <div ref={trackRef} className="marquee-track" style={{ '--marquee-duration': `${speed}s` }}>
        {groups.map((group) => (
          <div key={group} className="marquee-group">
            {items.map((item) => (
              <span key={`${group}-${item}`} className="marquee-item">
                {item}
                <span className="marquee-dot" aria-hidden="true" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
