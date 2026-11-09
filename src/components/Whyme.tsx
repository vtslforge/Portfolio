const Whyme = () => {
  return (
    <main className="mt-12" aria-labelledby="projects-heading">
      {/* Projects Heading */}
      <div className="flex items-center gap-2">

        <h2
          id="projects-heading"
          className="text-(--color-accent) text-header"
        >
          Why Me?
        </h2>
      </div>

      <article className="border border-(--color-border) p-3 mt-6 text-normal">
        <p className="text-(--color-primary-text)">
          I'm a developer who enjoys writing code, exploring new technologies,
          and turning ideas into reality. There's always something new I'm
          curious to learn or experiment with.
          <br />
          <br />
          I may not know everything, but I learn quickly, enjoy solving
          problems, and am always willing to figure things out.
          <br />
          <br />
          I believe in understanding how things work, building useful software,
          and getting a little better every day.
          <br />
          <br />
          And yes, More committed to code then her.
        </p>
      </article>
    </main>
  );
};

export default Whyme;
