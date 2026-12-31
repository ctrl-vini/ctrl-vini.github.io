import { motion } from "motion/react";
import { projects } from "../constants";

const PhonePreview = ({ images, title }) => (
  <div className="absolute inset-x-0 bottom-0 flex items-end justify-center gap-4 md:gap-6">
    {images.map((image, index) => (
      <motion.img
        key={image}
        src={image}
        alt={`Tela do ${title}`}
        loading="lazy"
        className={`w-[42%] max-w-[9rem] sm:max-w-[11.5rem] lg:max-w-[14rem] rounded-t-2xl shadow-2xl shadow-black/60 ${
          index % 2 ? "-mb-10 lg:-mb-16" : ""
        }`}
        initial={{ y: 80 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: index * 0.15, ease: "easeOut" }}
      />
    ))}
  </div>
);

const WindowPreview = ({ images, title }) => (
  <motion.img
    src={images[0]}
    alt={`Tela do ${title}`}
    loading="lazy"
    className="absolute max-w-none w-[130%] lg:w-[46rem] left-8 top-10 rounded-tl-xl ring-1 ring-white/10 shadow-2xl shadow-black/60"
    initial={{ x: 80 }}
    whileInView={{ x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, ease: "easeOut" }}
  />
);

const ProjectCard = ({ project, reversed }) => {
  const Preview = project.preview === "phone" ? PhonePreview : WindowPreview;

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
          {project.contents.map((content) => (
            <li key={content} className="leading-relaxed text-neutral-400">
              {content}
            </li>
          ))}
        </ul>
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
              className={`px-5 py-2 text-sm rounded-md hover-animation ${
                index === 0
                  ? "bg-radial from-lavender to-royal"
                  : "border border-white/15 hover:bg-white/10"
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
