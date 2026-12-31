import { useEffect, useRef } from "react";
import { gsap, lenis, reducedMotion } from "../lib/motion";

// Nome gigante em movimento. A rolagem acelera e inverte a direção.
const NameMarquee = () => {
  const track = useRef(null);

  useEffect(() => {
    if (reducedMotion) return;
    let x = 0;
    let direction = -1;
    const tick = () => {
      const velocity = lenis.velocity;
      if (Math.abs(velocity) > 0.4) direction = velocity > 0 ? -1 : 1;
      const width = track.current.firstElementChild.offsetWidth;
      x = (x + direction * (innerWidth / 900 + Math.abs(velocity) * 0.35)) % width;
      if (x > 0) x -= width;
      track.current.style.transform = `translateX(${x}px)`;
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, []);

  return (
    <h1 className="name" ref={track} aria-label="Vinicius Alves">
      {[0, 1, 2].map((copy) => (
        <span key={copy} aria-hidden="true">
          Vinicius Alves
          <i />
        </span>
      ))}
    </h1>
  );
};

export default NameMarquee;
