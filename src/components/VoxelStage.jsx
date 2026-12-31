import { useEffect, useRef } from "react";
import { gsap, reducedMotion, ScrollTrigger } from "../lib/motion";
import { getHeroShape, loadVoxels } from "../lib/voxelLoader";

// Modelo 3D em pixel art. Com `hero`, a rolagem da seção desmonta os cubos
// e monta com eles o gráfico de contribuições.
const VoxelStage = ({ shape, hero = false }) => {
  const box = useRef(null);

  useEffect(() => {
    let voxels = null;
    let active = true;
    let progress = 0;

    const trigger =
      hero && !reducedMotion
        ? ScrollTrigger.create({
            trigger: box.current.closest(".hero"),
            start: "top top",
            end: "bottom bottom",
            onUpdate: (self) => {
              progress = Math.min(1, self.progress * 1.12);
              voxels?.scroll(progress);
            },
          })
        : null;

    loadVoxels()
      .then((loaded) => {
        if (!active) return;
        voxels = loaded;
        voxels.mount(box.current, hero ? getHeroShape() : shape, hero);
        voxels.scroll(progress);
        gsap.ticker.add(voxels.frame);
      })
      .catch((error) => console.warn("Modelo 3D indisponível", error));

    return () => {
      active = false;
      trigger?.kill();
      if (!voxels) return;
      gsap.ticker.remove(voxels.frame);
      voxels.mount(null);
    };
  }, [shape, hero]);

  return <div className="stage" ref={box} aria-hidden="true" />;
};

export default VoxelStage;
