import { gsap, hasMouse, reducedMotion } from "./motion";

// Todo elemento com data-mag="força" é puxado pelo cursor. Devolve a função que desfaz.
export function attachMagnets(root) {
  if (!hasMouse || reducedMotion) return () => {};
  const controller = new AbortController();
  const { signal } = controller;

  root.querySelectorAll("[data-mag]").forEach((el) => {
    const force = Number(el.dataset.mag);
    const inner = el.querySelector("span");
    const pull = { duration: 0.6, ease: "power3.out", overwrite: "auto" };

    el.addEventListener(
      "pointermove",
      (e) => {
        const box = el.getBoundingClientRect();
        const x = (e.clientX - box.left - box.width / 2) * force;
        const y = (e.clientY - box.top - box.height / 2) * force;
        gsap.to(el, { x, y, ...pull });
        if (inner) gsap.to(inner, { x: x * 0.4, y: y * 0.4, ...pull });
      },
      { signal },
    );
    el.addEventListener(
      "pointerleave",
      () =>
        gsap.to(inner ? [el, inner] : el, {
          x: 0,
          y: 0,
          duration: 1.1,
          ease: "elastic.out(1,0.35)",
          overwrite: "auto",
        }),
      { signal },
    );
  });

  return () => controller.abort();
}
