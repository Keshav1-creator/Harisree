import { gsap, useGSAP, MOTION_OK } from "../lib/gsap";

/**
 * Scroll reveal for everything inside `scope`:
 *  - [data-reveal]  fades and rises once when it enters the viewport
 *  - [data-stagger] does the same for each direct child, one after another
 * Does nothing when the visitor prefers reduced motion.
 * Hover effects use the CSS `translate` property so they never fight GSAP's `transform`.
 */
export default function useReveal(scope) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const base = { autoAlpha: 0, y: 28, duration: 0.8, ease: "power3.out", clearProps: "transform,opacity,visibility" };

        // Inner page hero entrance.
        const heroCopy = gsap.utils.toArray("[data-page-hero] > *", scope.current);
        if (heroCopy.length) {
          const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
          tl.from(heroCopy, { y: 28, autoAlpha: 0, duration: 0.8, stagger: 0.1 });
          const photo = gsap.utils.toArray("[data-page-hero-photo]", scope.current);
          if (photo.length) tl.from(photo, { scale: 0.94, autoAlpha: 0, duration: 0.9, clearProps: "transform,opacity,visibility" }, 0.15);
        }

        gsap.utils.toArray("[data-reveal]", scope.current).forEach((el) => {
          gsap.from(el, { ...base, scrollTrigger: { trigger: el, start: "top 90%", once: true } });
        });

        gsap.utils.toArray("[data-stagger]", scope.current).forEach((group) => {
          gsap.from(group.children, {
            ...base,
            duration: 0.7,
            stagger: 0.08,
            scrollTrigger: { trigger: group, start: "top 88%", once: true },
          });
        });
      });
      return () => mm.revert();
    },
    { scope }
  );
}
