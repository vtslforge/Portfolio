const ProjectDeck = () => {
  const projects = [
    {
      projectName: "OrbitSpace",
      description:
        "OrbitSpace is a personal productivity and learning workspace. It brings task planning, a learning library, and saved resources together in one dashboard.",

      tech: [
        { name: "TypeScript", color: "#965064" },
        { name: "React", color: "#32766b" },
        { name: "Clerk Auth", color: "#965064" },
        { name: "Tailwind CSS", color: "#32766b" },
        { name: "React Player", color: "#8b642e" },
      ],

      image: "/Projects/orbitSpace.png",
      link: "https://orbitspace16.netlify.app/",
      github: "https://github.com/vtslforge/OrbitSpace",
    },

    {
      projectName: "Rootwise",
      description:
        "Rootwise under development - A social platfrom for your ideas",

      tech: [
        { name: "TypeScript", color: "#965064" },
        { name: "React", color: "#32766b" },
        { name: "BetterAuth", color: "#965064" },
        { name: "Tailwind CSS", color: "#32766b" },
        { name: "Express", color: "#8b642e" },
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
          className="text-header text-(--color-accent)"
        >
          Projects
        </h2>
      </div>

      {/* Projects Cards */}
      <div className="mt-3 flex flex-col gap-3">
        {projects.map((project) => (
          <article
            key={project.projectName}
            aria-labelledby={`project-${project.projectName}`}
            className="border border-(--color-border) mt-3 flex flex-col md:flex-row gap-3 p-3 hover:border-(--color-border-hover)"
          >
            {/* Project Image */}
            <figure className="aspect-video flex-1">
              <img
                src={project.image}
                alt={`Screenshot of ${project.projectName} application`}
                className="object-cover h-full w-full"
                loading="lazy"
              />
            </figure>

            {/* Project Details */}
            <div className="flex-1 flex flex-col gap-4">
              <h3
                id={`project-${project.projectName}`}
                className="text-(--color-accent) text-header"
              >
                {project.projectName}
              </h3>

              <p className="text-(--color-primary-text) text-normal">
                {project.description}
              </p>

              {/* Technologies */}
              <ul
                className="flex flex-wrap gap-x-1 gap-y-1"
                aria-label={`Technologies used in ${project.projectName}`}
              >
                {project.tech.map((tech) => (
                  <li
                    key={tech.name}
                    className="w-fit border border-(--color-border) p-1 px-2 cursor-default text-skills"
                    style={{ color: tech.color }}
                  >
                    {tech.name}
                  </li>
                ))}
              </ul>

              {/* Project Links */}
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
                    <span className="text-normal w-fit border border-(--color-border) text-(--color-primary-text) px-1 hover:border-(--color-border-hover) cursor-pointer">
                      Live Demo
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
                    <span className="text-normal w-fit border border-(--color-border) text-(--color-primary-text) px-1 hover:border-(--color-border-hover) cursor-pointer">
                      Source Code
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
