import Command from "../components/Command";
import GitLog from "../components/GitLog";
import Heading from "../components/Heading";
import Link from "../components/Link";
import NameMarquee from "../components/NameMarquee";
import ProjectArt from "../components/ProjectArt";
import VoxelStage from "../components/VoxelStage";
import { projectList, projects, reviews, tools } from "../constants";
import { hasMouse } from "../lib/motion";
import { useSite } from "../lib/site";

const INTRO =
  "Em mais de 3 anos, desenvolvi minhas habilidades em mobile, front-end e back-end para entregar soluções de alta qualidade.";
const REVIEW_DRIFT = [-20, -110, -60];

const Hero = () => (
  <section className="hero">
    <div className="stick">
      <VoxelStage hero />
      <p className="where">
        Localizado em
        <br />
        São Paulo, Brasil
      </p>
      <p className="role">
        Desenvolvedor
        <br />
        Full-stack e Mobile
        <small>
          {hasMouse ? "Clique" : "Toque"} no console para trocar,
          <br />
          arraste para girar
        </small>
      </p>
      <NameMarquee />
    </div>
  </section>
);

const Intro = () => (
  <section className="intro wrap">
    <p className="say">
      {INTRO.split(" ").flatMap((word, i) => [<span key={i}>{word}</span>, " "])}
    </p>
    <div className="side">
      <p>
        Hoje sou responsável técnico pelo Gestão UNA, liderando um time de cerca de 5 pessoas, do
        código à publicação na Google Play.
      </p>
      <Link className="round" to="/sobre/" data-mag="0.5" data-drift="-90">
        <span>Sobre mim</span>
      </Link>
    </div>
  </section>
);

const featured = projects.filter((project) => project.featured);

const Deck = () => {
  const { navigate } = useSite();
  return (
    <section className="deck" aria-label="Projetos">
      {featured.map((project) => {
        const to = `/projetos/${project.slug}/`;
        return (
          <article className={`proj ${project.theme}`} key={project.slug}>
            {/* Atalho do mouse. Teclado e leitor de tela usam o link "Abrir projeto". */}
            <div className="shot" data-open onClick={() => navigate(to)}>
              <ProjectArt project={project} />
            </div>
            <div className="info">
              <p>{project.tag}</p>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <ul>
                {project.contents.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link
                className="pill"
                to={to}
                data-mag="0.3"
                aria-label={`Abrir projeto ${project.title}`}
              >
                <span>Abrir projeto</span>
              </Link>
            </div>
          </article>
        );
      })}
    </section>
  );
};

const Tools = () => (
  <section className="tools" aria-label="Ferramentas">
    {tools.map((row, i) => (
      <div data-slide={i ? "right" : "left"} key={i}>
        {row.map(({ name, icon }) => (
          <span key={name}>
            <img src={`/assets/logos/${icon}.svg`} alt="" />
            {name}
          </span>
        ))}
      </div>
    ))}
  </section>
);

const Reviews = () => (
  <section className="reviews wrap">
    <Command>git log --author=colegas</Command>
    <Heading lines={["Quem já", "trabalhou comigo"]} />
    <div className="cols">
      {reviews.map((review, i) => (
        <figure data-drift={REVIEW_DRIFT[i]} key={review.name}>
          <figcaption>
            <img src={review.img} alt="" width="46" height="46" loading="lazy" />
            <span>
              <a href={review.url} target="_blank" rel="noopener noreferrer">
                {review.name}
              </a>
              <br />
              <small>{review.role}</small>
            </span>
          </figcaption>
          <blockquote>{review.body}</blockquote>
        </figure>
      ))}
    </div>
  </section>
);

const Home = () => (
  <>
    <Hero />
    <Intro />
    <Deck />
    <div className="bend from-duck" />
    <div className="more">
      <Link className="pill" to="/projetos/" data-mag="0.4">
        <span>
          Todos os projetos<sup>{projectList.length}</sup>
        </span>
      </Link>
    </div>
    <Tools />
    <section className="log wrap">
      <Command>git log --graph</Command>
      <Heading lines={["Experiência"]} />
      <GitLog limit={3} />
    </section>
    <Reviews />
  </>
);

export default Home;
