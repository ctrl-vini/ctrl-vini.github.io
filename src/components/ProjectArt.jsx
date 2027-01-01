const ProjectArt = ({ project }) => {
  if (project.preview === "window") {
    const [image] = project.images;
    return (
      <img
        className="window"
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
      />
    );
  }
  return (
    <div className="phones">
      {project.images.map((image, i) => (
        <img
          key={image.src}
          data-drift={i ? -130 : -40}
          src={image.src}
          alt={image.alt}
          width="520"
          height="1047"
        />
      ))}
    </div>
  );
};

export default ProjectArt;
