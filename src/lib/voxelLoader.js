import { reducedMotion } from "./motion";

let loading = null;
let voxels = null;

// O three.js só é baixado quando a primeira página com modelo 3D abre.
export const loadVoxels = () => {
  loading ??= import("./voxels").then(({ createVoxels }) => {
    voxels = createVoxels(reducedMotion);
    return voxels;
  });
  return loading;
};

// Modelo com que a página inicial abre. O comando "pato" do terminal troca.
let heroShape = "console";
export const getHeroShape = () => heroShape;
export const setHeroShape = (name, isOnHome) => {
  heroShape = name;
  if (isOnHome) voxels?.set(name);
};
