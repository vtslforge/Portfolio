import { useEffect, useRef, useState } from "react";

import { CgInstagram } from "react-icons/cg";
import { VscGithubAlt } from "react-icons/vsc";
import { FaXTwitter, FaLinkedinIn } from "react-icons/fa6";
import { IoMailOutline } from "react-icons/io5";
import { RiExternalLinkFill } from "react-icons/ri";
import { motion } from "motion/react";

const skills = [
  { name: "TypeScript", color: "#3178C6" },
  { name: "Python", color: "#3776AB" },
  { name: "Java", color: "#E76F00" },
  { name: "React", color: "#61DAFB" },
  { name: "Node.js", color: "#5FA04E" },
  { name: "Express", color: "#9CA3AF" },
  { name: "Tailwind CSS", color: "#06B6D4" },
  { name: "Figma", color: "#F24E1E" },
  { name: "PostgreSQL", color: "#4169E1" },
  { name: "Docker", color: "#2496ED" },
  { name: "Vercel", color: "#FFFFFF" },
  { name: "Git", color: "#F05032" },
  { name: "Notion", color: "#FFFFFF" },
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
  const audioHeaderPoster = useRef<HTMLAudioElement>(null);
  const fadeInterval = useRef<ReturnType<typeof setInterval> | null>(null);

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

  // Audio fade effect
  const fadeAudio = (audio: HTMLAudioElement, target: number) => {
    if (fadeInterval.current) {
      clearInterval(fadeInterval.current);
    }

    fadeInterval.current = setInterval(() => {
      const difference = target - audio.volume;

      if (Math.abs(difference) <= 0.05) {
        audio.volume = target;

        if (fadeInterval.current) {
          clearInterval(fadeInterval.current);
        }

        fadeInterval.current = null;

        if (target === 0) {
          audio.pause();
          audio.currentTime = 0;
        }

        return;
      }

      audio.volume += Math.sign(difference) * 0.05;
    }, 50);
  };

  const playAudio = async () => {
    const audio = audioHeaderPoster.current;
    if (!audio) return;

    audio.loop = true;
    audio.volume = 0;
    audio.currentTime = 0;

    try {
      await audio.play();
      fadeAudio(audio, 0.7);
    } catch (error) {
      console.error("Audio playback failed:", error);
    }
  };

  const stopAudio = () => {
    const audio = audioHeaderPoster.current;
    if (!audio) return;

    fadeAudio(audio, 0);
  };

  // Cleanup audio interval
  useEffect(() => {
    return () => {
      if (fadeInterval.current) {
        clearInterval(fadeInterval.current);
      }
    };
  }, []);

  return (
    <main className="flex-5 flex flex-col justify-evenly gap-8 md:gap-6">
      {/* Header video and audio */}
      <section
        className="h-40 sm:h-50 md:h-70 lg:h-60 overflow-hidden rounded-sm touch-pan-y"
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") playAudio();
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") stopAudio();
        }}
        onPointerDown={(e) => {
          if (e.pointerType === "touch") playAudio();
        }}
        onPointerUp={(e) => {
          if (e.pointerType === "touch") stopAudio();
        }}
        onPointerCancel={stopAudio}
        onContextMenu={(e) => e.preventDefault()}
      >
        <video
          src="/strom.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
          style={{ objectPosition: "90% 90%" }}
        />

        <audio ref={audioHeaderPoster} src="/header.mp3" preload="auto" loop />
      </section>

      {/* Profile description and social links */}
      <section className="w-full flex gap-3 h-30">
        <figure className="overflow-hidden rounded-2xl">
          <img src="image.png" alt="" className="h-full" />
        </figure>

        <article className="flex flex-col gap-2 justify-end h-full text-normal">
          <span className="text-(--color-header-text) font-poppins flex items-center gap-2 text-3xl text-nowrap">
            <p>Vatsalya</p>
            <img src="/verified.png" className="h-5 w-5" alt="" />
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

          {/* Visitor count */}
          <p className="text-[12px]">
            Visitors:{" "}
            {visitorLoading
              ? "Loading..."
              : visitors !== null
                ? visitors.toLocaleString()
                : "Unavailable"}
          </p>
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
      <section className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <motion.div
            key={skill.name}
            whileHover={{ color: skill.color }}
            className="w-fit bg-[#1b1b1b] cursor-default px-2 p-1 rounded-sm text-skills"
          >
            {skill.name}
          </motion.div>
        ))}
      </section>
    </main>
  );
};

export default AboutSection;
