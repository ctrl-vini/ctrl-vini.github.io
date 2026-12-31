import { useEffect, useRef } from "react";
import { projectList, projects } from "../constants";
import { gsap, hasMouse } from "../lib/motion";

const follow = (el, duration) => {
  const x = gsap.quickTo(el, "x", { duration, ease: "power3" });
  const y = gsap.quickTo(el, "y", { duration, ease: "power3" });
  return (px, py) => {
    x(px);
    y(py);
  };
};
const pop = (el, on) =>
  gsap.to(el, { scale: on ? 1 : 0, duration: 0.4, ease: "power3.out", overwrite: "auto" });

// Círculo "abrir" sobre as imagens de projeto e prévia sobre a lista de projetos.
const MouseFollower = () => {
  const cursor = useRef(null);
  const peek = useRef(null);
  const strip = useRef(null);

  useEffect(() => {
    if (!hasMouse) return;
    const moveCursor = follow(cursor.current, 0.35);
    const movePeek = follow(peek.current, 0.7);
    let last = null;
    let onShot = false;
    let onRow = false;

    // Roda também na rolagem: a página anda por baixo de um mouse parado.
    const check = () => {
      const hit = last && document.elementFromPoint(...last);
      const shot = Boolean(hit?.closest("[data-open]"));
      const row = hit?.closest("[data-peek]");
      if (shot !== onShot) pop(cursor.current, (onShot = shot));
      if (Boolean(row) !== onRow) pop(peek.current, (onRow = Boolean(row)));
      if (row) strip.current.style.transform = `translateY(${-300 * row.dataset.peek}px)`;
    };
    const handleMove = (e) => {
      last = [e.clientX, e.clientY];
      moveCursor(...last);
      movePeek(e.clientX + 60, e.clientY);
      check();
    };
    addEventListener("pointermove", handleMove);
    addEventListener("scroll", check, { passive: true });
    return () => {
      removeEventListener("pointermove", handleMove);
      removeEventListener("scroll", check);
    };
  }, []);

  if (!hasMouse) return null;
  return (
    <>
      <div className="cursor" ref={cursor} aria-hidden="true">
        abrir
      </div>
      <div className="peek" ref={peek} aria-hidden="true">
        <div ref={strip}>
          {projectList.map(({ title, slug }) => {
            const project = projects.find((p) => p.slug === slug);
            return project ? (
              <p key={title} className={project.theme}>
                <img src={project.images[0].src} alt="" />
              </p>
            ) : (
              <p key={title}>~/{title.toLowerCase()}</p>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default MouseFollower;
