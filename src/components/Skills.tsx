import { useState, type MouseEvent } from "react";
import { motion } from "motion/react";
import type { IconType } from "react-icons";
import {
  SiTypescript,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiFigma,
  SiDocker,
  SiVercel,
  SiGit,
  SiMysql,
  SiNotion,
} from "react-icons/si";
import { FaJava } from "react-icons/fa6";

type Skill = { name: string; icon: IconType; color: string };

type SkillGroup = {
  name: string;
  category: string;
  skills: Skill[];
};

const skillGroups: SkillGroup[] = [
  {
    name: "Languages",
    category: "All",
    skills: [
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "Python", icon: SiPython, color: "#FFD43B" },
      { name: "Java", icon: FaJava, color: "#F89820" },
    ],
  },
  {
    name: "Frontend",
    category: "Frontend",
    skills: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
    ],
  },
  {
    name: "Backend",
    category: "Backend",
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express", icon: SiExpress, color: "#9CA3AF" },
    ],
  },
  {
    name: "Database",
    category: "Database",
    skills: [
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4F8CC9" },
      { name: "MySql", icon: SiMysql, color: "#4F8CC9" },
    ],
  },
  {
    name: "Tools & Platforms",
    category: "Tools",
    skills: [
      { name: "Figma", icon: SiFigma, color: "#F24E1E" },
      { name: "Docker", icon: SiDocker, color: "#2496ED" },
      { name: "Vercel", icon: SiVercel, color: "#FFFFFF" },
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "Notion", icon: SiNotion, color: "#FFFFFF" },
    ],
  },
];

const filters = ["All", "Frontend", "Backend", "Database", "Tools"];

const Skills = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredGroups = skillGroups.filter(
    (group) => activeFilter === "All" || group.category === activeFilter,
  );

  const handleSelect = (filter: string, e: MouseEvent<HTMLButtonElement>) => {
    setActiveFilter(filter);
    e.currentTarget.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  };

  return (
    <section aria-labelledby="skills-heading" className="mt-12 rounded-2xl">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2
          id="skills-heading"
          className="text-header text-(--color-header-text) font-poppins"
        >
          SKILLS & TOOLS
        </h2>
        <div
          role="group"
          aria-label="Filter skills by category"
          className="w-full min-w-0 overflow-x-auto rounded-full scrollbar-none! sm:w-auto [&::-webkit-scrollbar]:hidden"
        >
          <div className="flex w-max min-w-full gap-1">
            {filters.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isActive}
                  onClick={(e) => handleSelect(filter, e)}
                  className={`relative flex-1 shrink-0 cursor-pointer whitespace-nowrap rounded-full px-3 py-1.5 text-center text-xs transition-colors sm:text-sm ${
                    isActive ? "text-white" : "text-white/40 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skills-filter-pill"
                      className="absolute inset-0 rounded-full bg-white/10"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 32,
                      }}
                    />
                  )}
                  <span className="relative">{filter}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Skill pills */}
      <ul className="mt-5 flex flex-wrap gap-2 sm:mt-6">
        {filteredGroups.flatMap((group) =>
          group.skills.map((skill) => {
            const Icon = skill.icon;
            return (
              <motion.li
                key={skill.name}
                layout
                transition={{ duration: 0.2 }}
                className="flex max-w-full cursor-default items-center gap-2 rounded-full border border-(--color-border) bg-[#1b1b1b] px-3 py-1.5 text-[13px] sm:text-sm"
              >
                <Icon
                  aria-hidden="true"
                  className="shrink-0"
                  style={{ color: skill.color }}
                />
                <span className="truncate">{skill.name}</span>
              </motion.li>
            );
          }),
        )}
      </ul>
    </section>
  );
};

export default Skills;
