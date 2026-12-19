import BlogCard from "./components/BlogCard";

const Blog = () => {
  const blogs = [
    {
      title: "How I Built My Own Database Migration System from Scratch",
      description:
        "Building a custom migration runner with Node.js, TypeScript, and PostgreSQL, without relying on external libraries.",
      link: "https://medium.com/@singhvatsalya16/how-i-built-my-own-database-migration-system-from-scratch-99f6c6d565e6?sharedUserId=singhvatsalya16",
      imageLink:
        "https://miro.medium.com/v2/resize:fit:720/format:webp/1*VuGuCmmuG3JcEzvbrF-BWQ.png",
    },
        {
      title: "I Tested Out the Best Browsers for Your Personality",
      description:
        "I’ve created a list of browsers to help you find the one that best matches your personality. This list is not ranked in any particular order.",
      link: "https://medium.com/@singhvatsalya16/i-tested-out-the-best-browsers-for-your-personality-3d7c2d66f501?sharedUserId=singhvatsalya16",
      imageLink:
        "https://miro.medium.com/v2/resize:fit:720/format:webp/1*x7p9EH8g2kmAzquxIHsrkQ.png",
    },
  ];

  return (
    <main className="min-h-screen pb-36 border p-3 border-t-0 border-dotted border-(--color-border)">
      <header className="border-b border-dotted border-(--color-border) pb-5">
        <h1 className="mt-2 text-3xl font-semibold text-(--color-header-text) font-poppins">
          Blogs
        </h1>
      </header>
      <div className="mt-6 flex flex-wrap gap-6">
        {blogs.map((blog) => (
          <div
            key={blog.title}
            className="basis-full lg:basis-[calc(50%-0.75rem)]"
          >
            <BlogCard {...blog} />
          </div>
        ))}
      </div>
    </main>
  );
};

export default Blog;
