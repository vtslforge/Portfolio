import { motion } from 'motion/react';

const Skills = () => {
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
  return (
    <section aria-labelledby="skills-heading" className="space-y-2 mt-12">
        <h2
          id="skills-heading"
          className="text-header text-(--color-header-text) font-poppins"
        >   
          SKILLS & TOOLS
        </h2>

        <div className="border-y border-dotted border-(--color-border) mt-3">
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
  )
}

export default Skills