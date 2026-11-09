const Experience = () => {
  return (
    <main className="mt-12" aria-labelledby="projects-heading">
      {/* Projects Heading */}
      <div className="flex items-center gap-2">

        <h2
          id="projects-heading"
          className="text-(--color-accent) text-header"
        >
          Experience
        </h2>
      </div>
      {/* Experience */}

      <article className="mt-6 grid grid-cols-[12px_1fr] gap-x-4">
        <div className="relative flex justify-center">
          <span className="absolute top-1 h-2 w-2 rounded-full bg-(--color-accent-green) z-10" />
          <span className="absolute top-4 bottom-0 w-0.5 bg-(--color-border)" />
        </div>

        <section className="pb-9 min-w-0">
          <p className="text-(--color-accent-rose) text-normal">Independent Developer</p>

          <p className="text-(--color-primary-text) pt-3 text-normal">
            Working independently on full-stack web development projects,
            exploring modern technologies, and building practical applications.
          </p>
        </section>
        <div className="relative flex justify-center">
          <span className="absolute top-1 h-2 w-2 rounded-full bg-(--color-accent-rose) z-10" />
        </div>

        <section className="min-w-0">
          <p className="text-(--color-accent-green) text-normal">Academic Project Developer & Lead</p>

          <p className="text-(--color-primary-text) pt-3 text-normal">
            Led and contributed to the development of academic software project,
            transforming ideas and requirements into functional applications
            while coordinating development activities.
          </p>
        </section>
      </article>
    </main>
  );
};

export default Experience;
