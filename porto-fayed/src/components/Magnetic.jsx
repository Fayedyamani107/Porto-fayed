import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function Magnetic({ children, strength = 0.28, max = 14, className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    const finePointer = window.matchMedia('(pointer: fine)');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reduceMotion.matches) return undefined;

    const clamp = gsap.utils.clamp(-max, max);
    const xTo = gsap.quickTo(element, 'x', { duration: 0.45, ease: 'power3.out' });
    const yTo = gsap.quickTo(element, 'y', { duration: 0.45, ease: 'power3.out' });

    const handleMove = (event) => {
      const rect = element.getBoundingClientRect();
      const offsetX = event.clientX - rect.left - rect.width / 2;
      const offsetY = event.clientY - rect.top - rect.height / 2;
      xTo(clamp(offsetX * strength));
      yTo(clamp(offsetY * strength));
    };

    const handleLeave = () => {
      xTo(0);
      yTo(0);
    };

    element.addEventListener('pointermove', handleMove);
    element.addEventListener('pointerleave', handleLeave);

    return () => {
      element.removeEventListener('pointermove', handleMove);
      element.removeEventListener('pointerleave', handleLeave);
      gsap.killTweensOf(element);
      gsap.set(element, { clearProps: 'transform' });
    };
  }, [max, strength]);

  return (
    <span ref={ref} className={`inline-flex will-change-transform ${className}`}>
      {children}
    </span>
  );
}
