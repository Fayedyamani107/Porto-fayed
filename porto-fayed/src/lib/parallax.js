import { gsap } from './gsapSetup';

const MAX_LAYER_SHIFT = 90;
const MAX_IMAGE_SHIFT = 6;

/**
 * Layered parallax driven by the existing Lenis + ScrollTrigger pipeline.
 *
 * `data-parallax="<px>"` on a decorative layer:
 *   positive → drifts against the scroll direction (reads as foreground)
 *   negative → lags behind the scroll direction (reads as background)
 * The closest `[data-parallax-scene]` controls the travel range; without one
 * the layer is its own scene.
 *
 * `data-parallax-image` on an oversized wrapper inside a masked frame:
 *   slides the media inside its mask for depth without moving the frame.
 * The wrapper must overhang the frame (see `.parallax-media`).
 */
export default function initLayeredParallax(select) {
  const compact = window.matchMedia('(max-width: 767px)').matches;
  const compactScale = compact ? 0.55 : 1;

  select('[data-parallax]').forEach((layer) => {
    const amount = Number.parseFloat(layer.dataset.parallax);
    if (!Number.isFinite(amount) || amount === 0) return;

    const shift = gsap.utils.clamp(
      -MAX_LAYER_SHIFT,
      MAX_LAYER_SHIFT,
      amount * compactScale,
    );
    const scene = layer.closest('[data-parallax-scene]') || layer;

    gsap.fromTo(
      layer,
      { y: shift },
      {
        y: -shift,
        ease: 'none',
        scrollTrigger: {
          trigger: scene,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.1,
          invalidateOnRefresh: true,
        },
      },
    );
  });

  select('[data-parallax-image]').forEach((layer) => {
    const frame = layer.parentElement;
    if (!frame) return;

    layer.classList.add('is-parallaxing');

    gsap.fromTo(
      layer,
      { yPercent: -MAX_IMAGE_SHIFT },
      {
        yPercent: MAX_IMAGE_SHIFT,
        ease: 'none',
        scrollTrigger: {
          trigger: frame,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
          invalidateOnRefresh: true,
        },
      },
    );
  });
}
