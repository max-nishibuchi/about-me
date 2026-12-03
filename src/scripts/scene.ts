// Motion for the painted multiplane scenes (PaintedPlanes.astro).
// - Scroll: far planes lag behind near ones, so the landscape has depth.
// - Load (hero only): the planes settle into place, nearest last.
// - Pointer (hero, mouse/trackpad only): planes drift a little, damped.
// With prefers-reduced-motion the composed still image is shown and nothing moves.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!calm) {
  document.querySelectorAll<HTMLElement>('[data-scene]').forEach((scene) => {
    const planes = [...scene.querySelectorAll<HTMLElement>('[data-depth]')];
    const isHero = scene.hasAttribute('data-settle');

    planes.forEach((plane) => {
      const depth = Number(plane.dataset.depth);

      gsap.to(plane, {
        yPercent: (1 - depth) * 12,
        ease: 'none',
        scrollTrigger: {
          trigger: scene,
          start: isHero ? 'top top' : 'top bottom',
          end: 'bottom top',
          scrub: 0.8,
        },
      });

      if (isHero) {
        gsap.from(plane, {
          y: 24 + depth * 110,
          duration: 2.6,
          delay: 0.1 + depth * 0.18,
          ease: 'expo.out',
        });
      }
    });

    if (isHero && window.matchMedia('(pointer: fine)').matches) {
      const movers = planes.map((plane) => ({
        depth: Number(plane.dataset.depth),
        to: gsap.quickTo(plane, 'x', { duration: 1.6, ease: 'power3.out' }),
      }));
      const host = scene.parentElement ?? scene;
      host.addEventListener('pointermove', (e) => {
        const mx = e.clientX / window.innerWidth - 0.5;
        movers.forEach((m) => m.to(-mx * 30 * m.depth));
      });
      host.addEventListener('pointerleave', () => movers.forEach((m) => m.to(0)));
    }
  });
}
