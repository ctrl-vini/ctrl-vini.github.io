import { useLayoutEffect } from "react";
import { attachMagnets } from "./magnet";
import { gsap, reducedMotion, ScrollTrigger } from "./motion";

const scrub = (trigger, start, end) => ({ trigger, start, end, scrub: true });

// Animações de rolagem da página. As seções só marcam o HTML com classes e data-*.
function animate(root) {
  const each = (selector, fn) => root.querySelectorAll(selector).forEach(fn);

  each(".hero", (el) =>
    gsap.to(el.querySelectorAll(".where, .role"), {
      opacity: 0,
      scrollTrigger: scrub(el, "top top", "30% top"),
    }),
  );

  each(".say", (el) =>
    gsap.from(el.children, {
      opacity: 0.16,
      stagger: 0.1,
      scrollTrigger: scrub(el, "top 82%", "bottom 48%"),
    }),
  );

  // Usa a propriedade "translate" para não brigar com o ímã, que usa transform.
  each("[data-drift]", (el) => {
    const offset = { value: 60 };
    gsap.to(offset, {
      value: Number(el.dataset.drift),
      ease: "none",
      scrollTrigger: scrub(el, "top bottom", "bottom top"),
      onUpdate: () => {
        el.style.translate = `0 ${offset.value * Math.min(1, innerWidth / 1000)}px`;
      },
    });
  });

  each("[data-slide]", (el) => {
    const shift = -innerWidth * 0.45;
    const left = el.dataset.slide === "left";
    gsap.fromTo(
      el,
      { x: left ? 0 : shift },
      { x: left ? shift : 0, ease: "none", scrollTrigger: scrub(el, "top bottom", "bottom top") },
    );
  });

  each(".window", (el) => {
    const inGallery = Boolean(el.closest(".gal"));
    gsap.from(el, {
      x: inGallery ? 0 : -160,
      y: inGallery ? 120 : 0,
      scrollTrigger: scrub(el, "top bottom", "top 20%"),
    });
  });

  each(".draw", (el) =>
    gsap.fromTo(
      el,
      { clipPath: "inset(-20% -20% 120% -20%)" },
      {
        clipPath: "inset(-20% -20% 0% -20%)",
        ease: "none",
        scrollTrigger: scrub(el, "top 70%", "bottom 60%"),
      },
    ),
  );

  each(".graph i", (el) =>
    gsap.from(el, {
      scale: 0,
      duration: 0.5,
      ease: "back.out(2)",
      scrollTrigger: { trigger: el, start: "top 70%" },
    }),
  );

  each(".bend", (el) =>
    gsap.to(el, { height: 0, ease: "none", scrollTrigger: scrub(el, "top bottom", "top 15%") }),
  );

  each("h1, h2", (el) => {
    const lines = el.querySelectorAll(".rise");
    if (!lines.length) return;
    gsap.from(lines, {
      yPercent: 115,
      duration: 1,
      stagger: 0.09,
      ease: "power3.out",
      delay: el.tagName === "H1" ? 0.35 : 0,
      scrollTrigger: { trigger: el, start: "top 88%" },
    });
  });

  each(".points li, .commit > ul li, .list li", (el) =>
    gsap.from(el, {
      y: 44,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 94%" },
    }),
  );
}

export function usePageEffects(ref, path) {
  useLayoutEffect(() => {
    const root = ref.current;
    const detachMagnets = attachMagnets(root);
    const context = reducedMotion ? null : gsap.context(() => animate(root), root);

    // Fontes e imagens mudam a altura da página depois do primeiro cálculo.
    let active = true;
    let timer;
    const refresh = () => {
      clearTimeout(timer);
      timer = setTimeout(() => active && ScrollTrigger.refresh(), 120);
    };
    document.fonts.ready.then(refresh);
    root.addEventListener("load", refresh, true);

    return () => {
      active = false;
      clearTimeout(timer);
      root.removeEventListener("load", refresh, true);
      detachMagnets();
      context?.revert();
    };
  }, [ref, path]);
}
