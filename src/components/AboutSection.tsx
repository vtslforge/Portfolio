const skills = [
  { name: "TypeScript", color: "#965064" },
  { name: "Python", color: "#5d762e" },
  { name: "Java", color: "#965064" },
  { name: "React", color: "#397348" },
  { name: "Node.js", color: "#5d762e" },
  { name: "Express", color: "#32766b" },
  { name: "Tailwind CSS", color: "#32766b" },
  { name: "Figma", color: "#32766b" },
  { name: "PostgreSQL", color: "#b74d43" },
  { name: "Docker", color: "#397348" },
  { name: "Vercel", color: "#8b642e" },
  { name: "Git", color: "#93600f" },
  { name: "Notion", color: "#a65324" },
];

const socialLinks = [
  {
    name: "GitHub",
    icon: "/github.svg",
    url: "https://github.com/vtslforge",
  },
  { name: "X", icon: "/x.svg", url: "https://x.com/sudo_npc" },
  {
    name: "LinkedIn",
    icon: "/linkedin.svg",
    url: "https://www.linkedin.com/in/vtslforge",
  },
  { name: "Email", icon: "/mail.svg", url: "mailto:singhvatsalya16@gmail.com" },
  {
    name: "Instagram",
    icon: "/instagram.svg",
    url: "https://www.instagram.com/",
  },
];

const AboutSection = () => {
  // const [Resume, setResume] = useState<string>("Resume");
  return (
    <main className="flex-5 flex flex-col justify-evenly mt-10 gap-8 md:gap-6 md:mt-0">
      <p className="text-(--color-primary-text) text-3xl text-header">
        Vatsalya Singh
      </p>
      <p className="text-(--color-primary-text) text-normal">
        I'm a full-stack developer who loves building AI-powered software,
        modern web experiences, and intelligent applications.
      </p>
      <span className="flex items-center gap-2">
        <img
          src="/pin.svg"
          className="h-4 -rotate-90 w-4"
          alt="pined project"
        />
        <div className="text-(--color-primary-text) text-normal">
          Building
          <a href="https://github.com/vtslforge/Rootwise.git">
            <span className="text-(--color-accent-warm)"> Rootwise</span>
          </a>
        </div>
      </span>
      <section className="flex flex-wrap gap-x-1 gap-y-1 ">
        {skills.map((skill) => (
          <div
            key={skill.name}
            style={{ color: skill.color }}
            className="w-fit border border-(--color-border) cursor-default px-2 text-skills"
          >
            {skill.name}
          </div>
        ))}
      </section>
      <section className="flex items-center gap-6">
        {socialLinks.map((social) => (
          <a
            key={social.name}
            href={social.url}
            target={social.name === "Email" ? undefined : "_blank"}
            rel={social.name === "Email" ? undefined : "noopener noreferrer"}
            aria-label={social.name}
            title={social.name}
          >
            <img src={social.icon} alt="" className="h-5 w-5" />
          </a>
        ))}
      </section>
      {/* <button
        onClick={() => setResume("Cooking soon")}
        className="text-normal w-fit border border-(--color-border) text-(--color-primary-text) px-1 hover:border-(--color-border-hover) cursor-pointer"
      >
        {Resume}
      </button> */}
    </main>
  );
};

export default AboutSection;
