import { useEffect, useState } from "react";
import CountLoader from "../Ui/CountLoader";

import { CgInstagram } from "react-icons/cg";
import { BsActivity } from "react-icons/bs";
import { VscGithubAlt } from "react-icons/vsc";
import { FaXTwitter, FaLinkedinIn } from "react-icons/fa6";
import { MdVerified } from "react-icons/md";
import { IoMailOutline } from "react-icons/io5";
import { RiExternalLinkFill } from "react-icons/ri";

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
        <img
          src="/cat.jpg"
          alt=""
          className="h-full w-full object-cover"
        />
      </section>

      {/* Profile description and social links */}
      <section className="w-full flex  gap-3 h-30 items-center">
        <img
          src="image.png"
          alt=""
          className="w-25 h-25  rounded-full aspect-square object-cover"
        />

        <article className="flex flex-col w-full gap-3 justify-center h-full text-normal">
          <span className="text-(--color-header-text) justify-between  font-poppins flex items-center gap-2 text-3xl text-nowrap w-full">
            <span className="flex items-center gap-1">
              <p className=" text-2xl md:text-3xl">Vatsalya</p>
              <MdVerified size={18} color="#1D9BF0" />
            </span>
            <div className="flex items-center gap-2 justify-center ">
              <BsActivity color="#ffffff81" size={12} />
              
              <p className="text-[12px] text-[#ffffff81]">
                {visitorLoading ? (
                  <CountLoader />
                ) : visitors !== null ? (
                  visitors.toLocaleString()
                ) : (
                  <CountLoader />
                )}
              </p>
            </div>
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
    </main>
  );
};

export default AboutSection;
