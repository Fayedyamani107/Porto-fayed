import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function TiltCard({
  children,
  className = '',
  maxTilt = 6,
  hoverScale = 1.012,
  ...rest
}) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    const finePointer = window.matchMedia('(pointer: fine)');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reduceMotion.matches) return undefined;

    gsap.set(element, { transformOrigin: 'center' });

    const rotateX = gsap.quickTo(element, 'rotationX', { duration: 0.55, ease: 'power3.out' });
    const rotateY = gsap.quickTo(element, 'rotationY', { duration: 0.55, ease: 'power3.out' });
    const scaleTo = gsap.quickTo(element, 'scale', { duration: 0.55, ease: 'power3.out' });

    const handleMove = (event) => {
      if (element.dataset.tiltReady !== 'true') {
        gsap.set(element, { transformPerspective: 1000, transformOrigin: 'center' });
        element.dataset.tiltReady = 'true';
      }

      const rect = element.getBoundingClientRect();
      const relativeX = (event.clientX - rect.left) / rect.width - 0.5;
      const relativeY = (event.clientY - rect.top) / rect.height - 0.5;

      rotateY(relativeX * maxTilt * 2);
      rotateX(relativeY * maxTilt * -2);
      scaleTo(hoverScale);

      element.style.setProperty('--glare-x', `${(relativeX + 0.5) * 100}%`);
      element.style.setProperty('--glare-y', `${(relativeY + 0.5) * 100}%`);
    };

    const handleLeave = () => {
      rotateX(0);
      rotateY(0);
      scaleTo(1);
    };

    element.addEventListener('pointermove', handleMove);
    element.addEventListener('pointerleave', handleLeave);

    return () => {
      element.removeEventListener('pointermove', handleMove);
      element.removeEventListener('pointerleave', handleLeave);
      gsap.killTweensOf(element);
      gsap.set(element, { clearProps: 'transform' });
    };
  }, [hoverScale, maxTilt]);

  return (
    <article ref={ref} className={`tilt-card ${className}`} {...rest}>
      {children}
    </article>
  );
}
