const About = () => {
  return (
    <main className="mt-12" aria-labelledby="projects-heading">
      {/* Projects Heading */}
      <div className="flex items-center gap-2">
        <h2
          id="projects-heading"
          className="text-header text-(--color-header-text) font-poppins"
        >
          About
        </h2>
      </div>

      <article className="text-normal pt-3">
        <ul className="space-y-6">
          <li>
            I'm a Full-Stack Developer, building modern web
            applications and exploring AI-powered solutions that solve
            real-world problems.
          </li>
          <li>
            I work across the stack, with a stronger focus on Backend
            Development, building scalable systems, APIs, and integrating AI
            technologies into applications.
          </li>
          <li>
            Completed my BCA from Presidency University and currently pursuing
            my MCA, constantly learning, experimenting, and turning ideas into
            working products.
          </li>
        </ul>
      </article>
    </main>
  );
};

export default About;
