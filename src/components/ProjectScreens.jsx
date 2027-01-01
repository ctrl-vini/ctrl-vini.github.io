// Todas as telas de um projeto. As de celular se movem em ritmos diferentes ao rolar.
const ProjectScreens = ({ images }) =>
  images.map(({ src, alt, width, height, phone }, i) => (
    <img
      key={src}
      className={phone ? "handset" : "window"}
      data-drift={phone ? (i % 2 ? -60 : -20) : undefined}
      src={src}
      alt={alt}
      width={width}
      height={height}
    />
  ));

export default ProjectScreens;
