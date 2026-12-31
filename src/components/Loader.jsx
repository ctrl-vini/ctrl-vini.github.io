import { useEffect, useState } from "react";
import { Html, useProgress } from "@react-three/drei";

const Loader = () => {
  const { progress } = useProgress();
  // Espera com prazo: depois de alguns segundos, avisamos que pode demorar
  // um pouco mais, em vez de deixar a pessoa sem saber o que está havendo.
  const [showReassurance, setShowReassurance] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowReassurance(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Html center className="flex flex-col items-center gap-3 w-48 text-center">
      <p className="font-medium text-xl">Carregando experiência 3D...</p>
      {/* Barra de progresso real: reforça que algo está acontecendo
          (ilusão de trabalho) enquanto comunica quanto falta. */}
      <div className="w-full h-1.5 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full transition-[width] duration-200 bg-lavender"
          style={{ width: `${Math.round(progress)}%` }}
        />
      </div>
      <p className="text-sm text-neutral-400">{Math.round(progress)}%</p>
      {showReassurance && progress < 100 && (
        <p className="text-xs text-neutral-500">
          Pode levar mais alguns segundos em conexões mais lentas.
        </p>
      )}
    </Html>
  );
};

export default Loader;
