// Várias telas do mesmo projeto, uma abaixo da outra. As de celular ficam por cima da anterior.
const ProjectScreens = ({ images }) =>
  images.map(({ src, alt, width, height, phone }) => (
    <img
      key={src}
      className={phone ? "handset" : "window"}
      data-drift={phone ? -60 : undefined}
      src={src}
      alt={alt}
      width={width}
      height={height}
    />
  ));

export default ProjectScreens;
