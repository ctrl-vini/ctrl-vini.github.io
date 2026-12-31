import { useImperativeHandle, useLayoutEffect, useRef } from "react";
import { gsap, lenis, reducedMotion } from "../lib/motion";

// "Olá" nas linguagens da stack, só na primeira visita da sessão.
const GREETINGS = [
  "print('Olá')",
  'console.log("Olá")',
  'System.out.println("Olá");',
  "SELECT 'Olá';",
  'git commit -m "Olá"',
  "echo Olá",
];

const firstVisit = () => {
  try {
    const seen = sessionStorage.getItem("ola");
    sessionStorage.setItem("ola", "1");
    return !seen;
  } catch {
    return true;
  }
};
const greet = !reducedMotion && firstVisit();

// Cortina curva que cobre a tela no carregamento e na troca de página.
const Curtain = ({ ref }) => {
  const box = useRef(null);
  const shape = useRef(null);
  const text = useRef(null);
  const handle = useRef(null);

  useLayoutEffect(() => {
    // a: borda de cima, b: borda de baixo, ac e bc: o quanto cada uma curva
    const edge = { a: 0, ac: 0, b: 100, bc: 100 };
    const paint = () =>
      shape.current.setAttribute(
        "d",
        `M0 ${edge.a}Q50 ${edge.ac} 100 ${edge.a}V${edge.b}Q50 ${edge.bc} 0 ${edge.b}Z`,
      );
    // Só uma animação por vez: a saída não pode esconder uma entrada que já começou.
    let timeline = null;
    const play = (vars) => {
      timeline?.kill();
      timeline = gsap.timeline({ onUpdate: paint, ...vars });
      return timeline;
    };
    const hide = () => {
      box.current.style.visibility = "hidden";
      box.current.classList.remove("first");
    };

    handle.current = {
      async cover(label) {
        timeline?.kill();
        text.current.textContent = label;
        box.current.classList.remove("first");
        box.current.style.visibility = "visible";
        Object.assign(edge, {
          a: reducedMotion ? 0 : 100,
          ac: reducedMotion ? 0 : 100,
          b: 100,
          bc: 100,
        });
        paint();
        if (reducedMotion) return;
        await play()
          .to(edge, { a: 0, duration: 0.75, ease: "power3.inOut" }, 0)
          .to(edge, { ac: 0, duration: 0.6, ease: "power3.inOut" }, 0)
          .fromTo(text.current, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.45 }, 0.3);
      },
      uncover() {
        if (reducedMotion) return hide();
        play({ onComplete: hide })
          .to(text.current, { opacity: 0, y: -60, duration: 0.3 }, 0)
          .to(edge, { b: 0, duration: 0.85, ease: "power3.inOut" }, 0.1)
          .fromTo(edge, { bc: 100 }, { bc: 0, duration: 1.02, ease: "power3.inOut" }, 0.1);
      },
    };
  }, []);

  useImperativeHandle(ref, () => ({
    cover: (label) => handle.current.cover(label),
    uncover: () => handle.current.uncover(),
  }));

  useLayoutEffect(() => {
    if (!greet) {
      handle.current.uncover();
      return;
    }
    lenis?.stop();
    let i = 0;
    const timer = setInterval(() => {
      i += 1;
      if (i < GREETINGS.length) {
        text.current.textContent = GREETINGS[i];
        return;
      }
      clearInterval(timer);
      handle.current.uncover();
      lenis?.start();
    }, 230);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="curtain first" ref={box} aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <path ref={shape} d="M0 0H100V100H0Z" />
      </svg>
      <p ref={text}>{greet ? GREETINGS[0] : ""}</p>
    </div>
  );
};

export default Curtain;
