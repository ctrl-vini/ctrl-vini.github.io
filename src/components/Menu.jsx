import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { mySocials } from "../constants";
import { attachMagnets } from "../lib/magnet";
import { gsap, lenis, reducedMotion } from "../lib/motion";
import { useSite } from "../lib/site";
import Link from "./Link";
import Terminal from "./Terminal";

const links = [
  ["/", "Início"],
  ["/projetos/", "Projetos"],
  ["/sobre/", "Sobre"],
  ["/contato/", "Contato"],
];
const DURATION = reducedMotion ? 0 : 0.8;
const hiddenX = (panel) => panel.offsetWidth + 120;

// Em telas largas o botão só aparece depois que o topo saiu da tela.
const useButtonVisible = () => {
  const check = () => innerWidth <= 900 || scrollY > innerHeight * 0.6;
  const [visible, setVisible] = useState(check);
  useEffect(() => {
    const update = () => setVisible(check());
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, []);
  return visible;
};

const Menu = ({ open }) => {
  const { path, setMenuOpen } = useSite();
  const visible = useButtonVisible() || open;
  const root = useRef(null);
  const button = useRef(null);
  const panel = useRef(null);
  const curve = useRef(null);
  const input = useRef(null);
  const focusTerminal = useRef(false);
  const wasOpen = useRef(false);

  useLayoutEffect(() => attachMagnets(root.current), []);

  useLayoutEffect(() => {
    const el = panel.current;
    gsap.set(el, { x: hiddenX(el) });
    const place = () => el.inert && gsap.set(el, { x: hiddenX(el) });
    addEventListener("resize", place);
    return () => removeEventListener("resize", place);
  }, []);

  useLayoutEffect(() => {
    gsap.to(button.current, {
      scale: visible ? 1 : 0,
      duration: reducedMotion ? 0 : 0.5,
      ease: visible ? "back.out(1.6)" : "power2.in",
    });
  }, [visible]);

  useLayoutEffect(() => {
    if (open === wasOpen.current) return;
    wasOpen.current = open;
    const el = panel.current;

    if (open) {
      lenis?.stop();
      el.style.visibility = "visible";
    } else {
      lenis?.start();
    }
    gsap.to(el, {
      x: open ? 0 : hiddenX(el),
      duration: DURATION,
      ease: "power3.inOut",
      overwrite: "auto",
      onComplete: () => {
        if (!open) el.style.visibility = "hidden";
        else if (focusTerminal.current) input.current.focus();
        focusTerminal.current = false;
      },
    });
    if (reducedMotion) return;

    const bow = { c: open ? -90 : 100 };
    gsap.to(bow, {
      c: open ? 100 : -90,
      duration: DURATION * 1.15,
      ease: "power3.inOut",
      onUpdate: () => curve.current.setAttribute("d", `M100 0V100Q${bow.c} 50 100 0`),
    });
    if (open) {
      gsap.fromTo(
        el.querySelectorAll("nav a"),
        { x: 110 },
        { x: 0, duration: 0.9, stagger: 0.05, ease: "power3.out", delay: 0.15 },
      );
    }
  }, [open]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape" && open) {
        setMenuOpen(false);
        button.current.focus();
      }
      if (e.key === "/" && !open && !e.target.closest("input, textarea")) {
        e.preventDefault();
        focusTerminal.current = true;
        setMenuOpen(true);
      }
    };
    addEventListener("keydown", handleKey);
    return () => removeEventListener("keydown", handleKey);
  }, [open, setMenuOpen]);

  return (
    <div ref={root}>
      <button
        ref={button}
        className={`burger ${open ? "open" : ""}`}
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        aria-expanded={open}
        aria-controls="menu"
        tabIndex={visible ? 0 : -1}
        data-mag="0.4"
        onClick={() => setMenuOpen(!open)}
      >
        <span>{open ? "x" : ">_"}</span>
      </button>
      <div className={`shade ${open ? "on" : ""}`} onClick={() => setMenuOpen(false)} />
      <aside id="menu" className="menu" ref={panel} aria-label="Menu" inert={!open}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path ref={curve} d="M100 0V100Q100 50 100 0" />
        </svg>
        <nav aria-label="Páginas">
          {links.map(([to, name]) => (
            <Link
              key={to}
              to={to}
              className={to === path ? "on" : undefined}
              aria-current={to === path ? "page" : undefined}
            >
              {name}
            </Link>
          ))}
        </nav>
        <Terminal inputRef={input} />
        <div className="soc">
          {mySocials.map(({ name, href }) => (
            <a key={name} href={href} target="_blank" rel="noopener noreferrer">
              {name}
            </a>
          ))}
        </div>
      </aside>
    </div>
  );
};

export default Menu;
