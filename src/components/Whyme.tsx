const Whyme = () => {
  return (
    <main className="mt-12" aria-labelledby="projects-heading">
      {/* Projects Heading */}
      <div className="flex items-center gap-2">
        <h2
          id="projects-heading"
          className="text-header text-(--color-header-text) font-poppins"
        >
          Why Me?
        </h2>
      </div>

      <article className="text-normal pt-3">
        <ul className="space-y-6">
          <li>
            I'm a developer who enjoys writing code, exploring new technologies,
            and turning ideas into reality. There's always something new I'm
            curious to learn or experiment with.
          </li>
          <li>
            I may not know everything, but I learn quickly, enjoy solving
            problems, and am always willing to figure things out.
          </li>
          <li>
            I believe in understanding how things work, building useful
            software, and getting a little better every day.
          </li>
          <li>And yes, More committed to code then her.</li>
        </ul>
      </article>
    </main>
  );
};

export default Whyme;
