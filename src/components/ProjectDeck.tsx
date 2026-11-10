import { motion } from "motion/react";
import { MdArrowOutward } from "react-icons/md";
import { FaCode } from "react-icons/fa6";

const ProjectDeck = () => {
  const projects = [
    {
      projectName: "OrbitSpace",
      description:
        "OrbitSpace is a personal productivity and learning workspace. It brings task planning, a learning library, and saved resources together in one dashboard.",

      tech: [
        { name: "TypeScript", color: "#3178C6" },
        { name: "React", color: "#61DAFB" },
        { name: "Tailwind CSS", color: "#06B6D4" },
        { name: "React Player", color: "#E879F9" },
      ],

      image: "/Projects/orbitSpace.png",
      link: "https://orbitspace16.netlify.app/",
      github: "https://github.com/vtslforge/OrbitSpace",
    },

    {
      projectName: "Rootwise",
      description:
        "Rootwise under development - A social platform for your ideas.",

      tech: [
        { name: "TypeScript", color: "#3178C6" },
        { name: "React", color: "#61DAFB" },
        { name: "Better Auth", color: "#E879F9" },
        { name: "Tailwind CSS", color: "#06B6D4" },
        { name: "Express", color: "#9CA3AF" },
      ],

      image: "/Projects/Rootwise.png",
      github: "https://github.com/vtslforge/Rootwise.git",
    },
  ];

  return (
    <main className="mt-12" aria-labelledby="projects-heading">
      {/* Projects Heading */}
      <div className="flex items-center gap-2">
        <h2 className="text-header text-(--color-header-text) font-poppins">
          Projects
        </h2>
      </div>

      {/* Projects Cards */}
      <div className="mt-3 flex flex-col gap-9 border-dotted border-(--color-border) border p-3">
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
              <h3 className="text-md text-(--color-header-text) font-poppins">
                {project.projectName}
              </h3>
              <p>{project.description}</p>

              {/* Technologies */}
              <ul
                className="flex flex-wrap gap-x-1 gap-y-1"
                aria-label={`Technologies used in ${project.projectName}`}
              >
                {project.tech.map((tech) => (
                  <motion.li
                    whileHover={{ color: tech.color }}
                    key={tech.name}
                    className="w-fit bg-[#1b1b1b] cursor-default px-2 p-1 rounded-sm text-skills"
                  >
                    {tech.name}
                  </motion.li>
                ))}
              </ul>

              {/* Project Links */}
              <div className="mt-auto flex flex-wrap gap-2">
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.projectName} live demo (opens in a new tab)`}
                    className="inline-flex items-center justify-center"
                  >
                    <span className="text-normal flex items-center gap-1 w-fit bg-[#1b1b1b] cursor-pointer px-2 p-1 rounded-sm">
                      Live Demo<MdArrowOutward />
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
                    <span className="text-normal flex items-center gap-2 w-fit bg-[#1b1b1b] cursor-pointer px-2 p-1 rounded-sm">
                      Code <FaCode />
                    </span>
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
};

export default ProjectDeck;
