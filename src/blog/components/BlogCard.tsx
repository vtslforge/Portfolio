import { MdArrowOutward } from "react-icons/md";
import { SiMedium } from "react-icons/si";

type BlogCardProps = {
  title: string;
  description?: string;
  link: string;
  imageLink: string;
};

const BlogCard = ({ title, description, link, imageLink }: BlogCardProps) => {
  return (
    <article className="w-full overflow-hidden rounded-2xl border border-white/10 bg-[#1b1b1b] shadow-lg shadow-black/20">
      <img
        src={imageLink}
        alt={`${title} article cover`}
        loading="lazy"
        className="aspect-3/2 w-full object-cover"
      />
      <div className="flex flex-col gap-5 p-5 sm:p-6">
        <div className="space-y-2">
          <h2 className="font-poppins text-lg font-semibold leading-tight text-(--color-header-text) sm:text-xl">
            {title}
          </h2>
          {description && (
            <p className="text-sm leading-relaxed text-white/65">
              {description}
            </p>
          )}
        </div>
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${title} on Medium (opens in a new tab)`}
          className="inline-flex w-fit items-center gap-2 rounded-full bg-[#fff4e5] px-4 py-2.5 text-sm font-medium text-black transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <SiMedium aria-hidden="true" />
          Read on Medium
          <MdArrowOutward aria-hidden="true" />
        </a>
      </div>
    </article>
  );
};

export default BlogCard;
