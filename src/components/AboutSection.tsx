import { useEffect, useState } from "react";

import { CgInstagram } from "react-icons/cg";
import { VscGithubAlt } from "react-icons/vsc";
import { FaXTwitter, FaLinkedinIn } from "react-icons/fa6";
import { IoMailOutline } from "react-icons/io5";
import { RiExternalLinkFill } from "react-icons/ri";
import { motion } from "motion/react";
import { SyncLoader } from "react-spinners";

const skillGroups = [
  {
    name: "Languages",
    skills: [
      { name: "TypeScript", color: "#3178C6" },
      { name: "Python", color: "#3776AB" },
      { name: "Java", color: "#E76F00" },
    ],
  },
  {
    name: "Frontend",
    skills: [
      { name: "React", color: "#61DAFB" },
      { name: "Tailwind CSS", color: "#06B6D4" },
    ],
  },
  {
    name: "Backend & Data",
    skills: [
      { name: "Node.js", color: "#5FA04E" },
      { name: "Express", color: "#9CA3AF" },
      { name: "PostgreSQL", color: "#4169E1" },
    ],
  },
  {
    name: "Tools & Platforms",
    skills: [
      { name: "Figma", color: "#F24E1E" },
      { name: "Docker", color: "#2496ED" },
      { name: "Vercel", color: "#FFFFFF" },
      { name: "Git", color: "#F05032" },
      { name: "Notion", color: "#FFFFFF" },
    ],
  },
];

const socialLinks = [
  {
    name: "GitHub",
    icon: VscGithubAlt,
    url: "https://github.com/vtslforge",
  },
  {
    name: "X",
    icon: FaXTwitter,
    url: "https://x.com/sudo_npc",
  },
  {
    name: "LinkedIn",
    icon: FaLinkedinIn,
    url: "https://www.linkedin.com/in/vtslforge",
  },
  {
    name: "Instagram",
    icon: CgInstagram,
    url: "https://www.instagram.com/",
  },
  {
    name: "Email",
    icon: IoMailOutline,
    url: "mailto:singhvatsalya16@gmail.com",
  },
];

const AboutSection = () => {
  const [visitors, setVisitors] = useState<number | null>(null);
  const [visitorLoading, setVisitorLoading] = useState(true);

  // Fetch visitors count
  useEffect(() => {
    const controller = new AbortController();

    const fetchVisitors = async () => {
      try {
        const response = await fetch("/api/visitors", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to fetch visitors");
        }

        const data: { visitors: number } = await response.json();
        setVisitors(data.visitors);
      } catch (error) {
        if (error instanceof Error && error.name !== "AbortError") {
          setVisitors(null);
        }
      } finally {
        if (!controller.signal.aborted) {
          setVisitorLoading(false);
        }
      }
    };

    fetchVisitors();

    return () => controller.abort();
  }, []);

  return (
    <main className="flex-5 flex flex-col justify-evenly gap-8 md:gap-6">
      <section className="h-40 overflow-hidden rounded-sm sm:h-50 md:h-70 lg:h-60">
        <img src="/image.png" alt="" className="h-full w-full object-cover" />
      </section>

      {/* Profile description and social links */}
      <section className="w-full flex  gap-3 h-30">
        <figure className="overflow-hidden rounded-2xl">
          <img src="image.png" alt="" className="h-full" />
        </figure>

        <article className="flex flex-col w-full gap-3 justify-center h-full text-normal">
          <span className="text-(--color-header-text) justify-between  font-poppins flex items-center gap-2 text-3xl text-nowrap w-full">
            <span className="flex items-center gap-1">
              <p>Vatsalya</p>
              <img src="/verified.png" className="h-5 w-5" alt="" />
            </span>

            <p className="text-normal">
              {visitorLoading
                ? <SyncLoader speedMultiplier={0.5} size={3} color="#ffffff81" />
                : visitors !== null
                  ? visitors.toLocaleString()
                  : "Unavailable"}
            </p>
          </span>

          <p>Full-Stack Dev - Web & AI Systems</p>

          <div className="flex items-center gap-4">
            {socialLinks.map(({ name, icon: Icon, url }) => (
              <a
                key={name}
                href={url}
                target={name === "Email" ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={name}
                title={name}
                className="text-muted-foreground hover:text-foreground transition-all duration-200 hover:-translate-y-0.5"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </article>
      </section>

      {/* Location and CV */}
      <section className="items-start gap-2 flex flex-col">
        <p className="text-normal">Bengaluru, Karnataka, India &nbsp; He/Him</p>

        <div className="flex items-center gap-2 text-sm">
          <span className="text-muted-foreground">Building</span>

          <a
            href="https://github.com/vtslforge/Rootwise.git"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-[#a76b7b]"
          >
            Rootwise
            <RiExternalLinkFill className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>

      {/* Skills */}
      <section aria-labelledby="skills-heading" className="space-y-2">
        <h2
          id="skills-heading"
          className="text-header text-(--color-header-text) font-poppins"
        >
          Skills & tools
        </h2>

        <div className="border-y border-dotted border-(--color-border)">
          {skillGroups.map((group) => (
            <div
              key={group.name}
              className="grid grid-cols-[minmax(6.5rem,0.8fr)_2fr] items-start gap-3 border-b border-dotted border-(--color-border) py-3 last:border-b-0 sm:grid-cols-[10rem_1fr]"
            >
              <h3 className="text-skills pt-0.5 text-white/50">{group.name}</h3>
              <ul className="flex flex-wrap items-center gap-x-2 gap-y-1">
                {group.skills.map((skill, index) => (
                  <li
                    key={skill.name}
                    className="inline-flex items-center gap-2"
                  >
                    {index > 0 && (
                      <span
                        aria-hidden="true"
                        className="text-skills text-white/30"
                      >
                        /
                      </span>
                    )}
                    <motion.span
                      whileHover={{ color: skill.color }}
                      className="text-skills cursor-default transition-colors"
                    >
                      {skill.name}
                    </motion.span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default AboutSection;
