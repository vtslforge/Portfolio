const Experience = () => {
  return (
    <main className="mt-12" aria-labelledby="projects-heading">
      {/* Projects Heading */}
      <div className="flex items-center gap-2">
        <h2
          id="projects-heading"
          className="text-header text-(--color-header-text) font-poppins"
        >
          Experience
        </h2>
      </div>

      <article className="text-normal pt-3">
        <section className="mt-3">
          <span>
            <h1 className="text-[#ffffffe1]">Independent developer</h1>
            <p className="text-sm"> July 2023 - present</p>
          </span>
          <p className="pt-2">
            Building full-stack web applications and exploring AI-powered
            integrations, working with React, TypeScript, Node.js, and modern
            frontend technologies. Developing backend services, REST APIs,
            database architectures, and authentication systems using Express and
            PostgreSQL, while experimenting with LLM-powered features and Model
            Context Protocol (MCP).
          </p>
        </section>
        <section className="mt-6">
          <span>
            <h1 className="text-[#ffffffe1]">
              Academic Project Developer & Lead
            </h1>
            <p className="text-sm"> September 2025 - April 2026</p>
          </span>
          <p className="pt-2">
            Led and contributed to academic software development projects,
            translating ideas and requirements into functional applications.
            Coordinated development activities, worked across frontend and
            backend components, and collaborated on debugging, problem-solving,
            and implementation.
          </p>
        </section>
      </article>
    </main>
  );
};

export default Experience;
