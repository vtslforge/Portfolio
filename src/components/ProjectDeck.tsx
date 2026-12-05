import { motion } from "motion/react";
import type { ReactNode } from "react";
import { MdArrowOutward, MdPlayCircle } from "react-icons/md";
import { FaCode, FaShieldHalved } from "react-icons/fa6";
// import { LuBook } from "react-icons/lu";
import {
  SiTypescript,
  SiReact,
  SiTailwindcss,
  SiExpress,
} from "react-icons/si";

type Tech = {
  name: string;
  color: string;
  icon?: ReactNode;
};

const TechStackCard = ({
  projectName,
  tech,
}: {
  projectName: string;
  tech: Tech[];
}) => {
  return (
    <div className="flex w-fit items-center gap-2">
      <ul
        className="flex items-center -space-x-1.5"
        aria-label={`Technologies used in ${projectName}`}
      >
        {tech.map((t, i) => (
          <motion.li
            key={t.name}
            title={t.name}
            whileHover={{
              borderColor: t.color,
            }}
            transition={{ duration: 0.2 }}
            style={{ zIndex: tech.length - i, color: t.color }}
            className="relative grid size-6 shrink-0 cursor-default place-items-center rounded-full border border-white/10 bg-[#1b1b1b] text-xs ring-2 ring-[#111] hover:z-20!"
          >
            {t.icon ?? (
              <span className="text-[8px] font-bold">
                {t.name.slice(0, 2).toUpperCase()}
              </span>
            )}
            <span className="sr-only">{t.name}</span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
};

const ProjectDeck = () => {
  const projects = [
    {
      projectName: "OrbitSpace",
      description:
        "OrbitSpace is a personal productivity and learning workspace. It brings task planning, a learning library, and saved resources together in one dashboard.",

      tech: [
        { name: "TypeScript", color: "#3178C6", icon: <SiTypescript /> },
        { name: "React", color: "#61DAFB", icon: <SiReact /> },
        { name: "Tailwind CSS", color: "#06B6D4", icon: <SiTailwindcss /> },
        { name: "React Player", color: "#E879F9", icon: <MdPlayCircle /> },
      ],

      image: "/Projects/orbitSpace.png",
      link: "https://orbitspace16.netlify.app/",
      github: "https://github.com/vtslforge/OrbitSpace",
      // docs: "docs",
    },

    {
      projectName: "Rootwise",
      description:
        "Rootwise under development - A social platform for your ideas.",

      tech: [
        { name: "TypeScript", color: "#3178C6", icon: <SiTypescript /> },
        { name: "React", color: "#61DAFB", icon: <SiReact /> },
        { name: "Express", color: "#9CA3AF", icon: <SiExpress /> },
        { name: "Better Auth", color: "#E879F9", icon: <FaShieldHalved /> },
        { name: "Tailwind CSS", color: "#06B6D4", icon: <SiTailwindcss /> },
      ],

      image: "/Projects/Rootwise.png",
      github: "https://github.com/vtslforge/Rootwise.git",
    },
  ];

  return (
    <main className="mt-12" aria-labelledby="projects-heading">
      {/* Projects Heading */}
      <div className="flex items-center gap-2">
        <h2
          id="projects-heading"
          className="text-header text-(--color-header-text) font-poppins"
        >
          PROJECTS
        </h2>
      </div>

      {/* Projects Cards */}
      <div className="space-y-6 mt-3">
        {projects.map((project) => (
          <article
            key={project.projectName}
            aria-labelledby={`project-${project.projectName}`}
            className="flex flex-col md:flex-row gap-3"
          >
            {/* Project Image */}
            <figure className="aspect-video flex-1 overflow-hidden rounded-md">
              <motion.img
                whileHover={{ scale: 1.05 }}
                src={project.image}
                alt={`Screenshot of ${project.projectName} application`}
                className="object-cover h-full w-full rounded-md"
                loading="lazy"
              />
            </figure>

            {/* Project Details */}
            <div className="flex-1 flex flex-col gap-4">
              <h3
                id={`project-${project.projectName}`}
                className="text-md text-(--color-header-text) font-poppins"
              >
                {project.projectName}
              </h3>
              <p>{project.description}</p>

              {/* Technologies */}
              <TechStackCard
                projectName={project.projectName}
                tech={project.tech}
              />

              {/* Project Links */}
              <div className="mt-auto flex flex-wrap gap-2 ">
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.projectName} live demo (opens in a new tab)`}
                    className="inline-flex items-center justify-center"
                  >
                    <span className="text-normal flex items-center gap-1 w-fit bg-[#c2c0c0] cursor-pointer px-3 p-1 rounded-3xl text-black">
                      Live Demo
                      <MdArrowOutward />
                    </span>
                  </a>
                )}

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.projectName} source code on GitHub (opens in a new tab)`}
                    className="inline-flex items-center justify-center"
                  >
                    <span className="text-normal flex rounded-full border hover:text-amber-50 items-center gap-2 w-fit cursor-pointer px-2 p-2">
                      <FaCode />
                    </span>
                  </a>
                )}
                {/* {project.docs && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.projectName} source code on GitHub (opens in a new tab)`}
                    className="inline-flex items-center justify-center"
                  >
                    <span className="text-normal flex items-center gap-2 w-fit cursor-pointer hover:text-amber-50 p-2 rounded-full border">
                      <LuBook />
                    </span>
                  </a>
                )} */}
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
};

export default ProjectDeck;
