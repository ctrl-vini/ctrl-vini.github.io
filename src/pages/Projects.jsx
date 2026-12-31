import Command from "../components/Command";
import Heading from "../components/Heading";
import Link from "../components/Link";
import { projectList } from "../constants";

const Row = ({ project }) => {
  const cells = (
    <>
      <strong>{project.title}</strong>
      <span>{project.about}</span>
      <span>{project.stack}</span>
    </>
  );
  return project.slug ? <Link to={`/projetos/${project.slug}/`}>{cells}</Link> : <div>{cells}</div>;
};

const Projects = () => (
  <>
    <section className="head wrap">
      <Command>ls ~/projetos</Command>
      <Heading as="h1" lines={["Do app na loja", "à placa de circuito"]} />
    </section>
    <ul className="list wrap">
      {projectList.map((project, i) => (
        <li data-peek={i} key={project.title}>
          <Row project={project} />
        </li>
      ))}
    </ul>
  </>
);

export default Projects;
