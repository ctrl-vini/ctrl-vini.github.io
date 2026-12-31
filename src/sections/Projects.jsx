import { useState } from "react";
import { motion } from "motion/react";
import { projects } from "../constants";

// Tela esqueleto: mostra um placeholder no lugar e tamanho exatos da imagem
// até ela carregar, em vez de deixar o espaço vazio.
const ProjectImage = ({ src, alt, className, index = 0, direction = "y" }) => {
  const [loaded, setLoaded] = useState(false);
  const offset = direction === "x" ? { x: 80 } : { y: 80 };
  // "absolute" já serve de contexto de posicionamento para o esqueleto;
  // só adiciona "relative" quando a classe recebida não posiciona o elemento.
  const needsRelative = !className.includes("absolute");

  return (
    <motion.div
      className={`overflow-hidden ${needsRelative ? "relative" : ""} ${className}`}
      initial={offset}
      whileInView={{ x: 0, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.15, ease: "easeOut" }}
    >
      {!loaded && <div className="absolute inset-0 skeleton" aria-hidden="true" />}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className={`block w-full h-full object-cover transition-opacity duration-300 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </motion.div>
  );
};

const PhonePreview = ({ images, title }) => (
  <div className="absolute inset-x-0 bottom-0 flex items-end justify-center gap-4 md:gap-6">
    {images.map((image, index) => (
      <ProjectImage
        key={image}
        src={image}
        alt={`Tela do ${title}`}
        index={index}
        className={`w-[42%] max-w-[9rem] sm:max-w-[11.5rem] lg:max-w-[14rem] aspect-[520/1047] rounded-t-2xl shadow-2xl shadow-black/60 ${
          index % 2 ? "-mb-10 lg:-mb-16" : ""
        }`}
      />
    ))}
  </div>
);

const WindowPreview = ({ images, title }) => (
  <ProjectImage
    src={images[0]}
    alt={`Tela do ${title}`}
    direction="x"
    className="absolute max-w-none w-[130%] lg:w-[46rem] aspect-[1290/911] left-8 top-10 rounded-tl-xl ring-1 ring-white/10 shadow-2xl shadow-black/60"
  />
);

const VISIBLE_CONTENTS = 2;

const ProjectCard = ({ project, reversed }) => {
  const Preview = project.preview === "phone" ? PhonePreview : WindowPreview;
  // Revelar aos poucos: mostra só o essencial de cara e deixa o resto
  // disponível sob demanda, em vez de despejar tudo de uma vez.
  const [expanded, setExpanded] = useState(false);
  const hasMore = project.contents.length > VISIBLE_CONTENTS;
  const visibleContents = expanded
    ? project.contents
    : project.contents.slice(0, VISIBLE_CONTENTS);

  return (
    <article className="grid overflow-hidden rounded-2xl bg-gradient-to-b from-storm to-indigo lg:grid-cols-2">
      <div
        className={`relative h-[20rem] sm:h-[25rem] lg:h-auto lg:min-h-[30rem] overflow-hidden ${
          reversed ? "lg:order-last" : ""
        }`}
        style={{ background: project.background }}
      >
        <Preview images={project.images} title={project.title} />
      </div>

      <div className="flex flex-col justify-center gap-4 p-6 md:p-10">
        <span className="text-sm text-aqua">{project.tag}</span>
        <h3 className="text-2xl font-bold lg:text-3xl">{project.title}</h3>
        <p className="leading-relaxed text-neutral-300">
          {project.description}
        </p>
        <ul className="pl-4 space-y-2 list-disc list-outside marker:text-lavender">
          {visibleContents.map((content) => (
            <li key={content} className="leading-relaxed text-neutral-400">
              {content}
            </li>
          ))}
        </ul>
        {hasMore && (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="self-start text-sm transition-colors cursor-pointer text-aqua hover:text-white"
          >
            {expanded
              ? "Ver menos"
              : `Ver mais (+${project.contents.length - VISIBLE_CONTENTS})`}
          </button>
        )}
        <ul className="flex flex-wrap gap-2 mt-2">
          {project.technologies.map((technology) => (
            <li
              key={technology}
              className="px-3 py-1 text-xs rounded-full bg-white/10 text-neutral-300"
            >
              {technology}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-3 mt-4">
          {project.links.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`px-5 py-2 text-sm rounded-md whitespace-nowrap hover-animation ${
                index === 0 ? "btn-primary" : "btn-secondary"
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </article>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="c-space section-spacing">
      <h2 className="text-heading">Meus Projetos</h2>
      <div className="flex flex-col gap-8 mt-12">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            reversed={index % 2 === 1}
          />
        ))}
      </div>
    </section>
  );
};

export default Projects;
