import Command from "../components/Command";
import Heading from "../components/Heading";
import Link from "../components/Link";
import ProjectArt from "../components/ProjectArt";
import VoxelStage from "../components/VoxelStage";
import { projects } from "../constants";

const Project = ({ slug }) => {
  const index = projects.findIndex((project) => project.slug === slug);
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <section className={`case ${project.theme}`}>
        <div className="txt">
          <p className="tag">{project.tag}</p>
          <Heading as="h1" lines={[project.title]} />
          <p>{project.description}</p>
          <div className="links">
            {project.links.map(({ name, href }) => (
              <a
                className="pill"
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                data-mag="0.3"
              >
                <span>{name}</span>
              </a>
            ))}
          </div>
        </div>
        <VoxelStage shape={project.shape} />
      </section>
      <section className="points wrap">
        <div>
          <Command>cat {slug}/README.md</Command>
          <Heading lines={["O que fiz"]} />
          <div className="tags">
            {project.technologies.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </div>
        <ul>
          {project.contents.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      <section className={`gal ${project.theme}`} aria-label={`Telas do ${project.title}`}>
        <ProjectArt project={project} />
      </section>
      <Link className="next wrap" to={`/projetos/${next.slug}/`}>
        <Command>cd ../{next.slug}</Command>
        <h2>{next.title}</h2>
      </Link>
    </>
  );
};

export default Project;
