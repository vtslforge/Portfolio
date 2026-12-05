import { motion } from "framer-motion";

const pixels = [
  { x: 8, y: 0 }, // top
  { x: 12, y: 4 }, // top right
  { x: 16, y: 8 }, // right
  { x: 12, y: 12 }, // bottom right
  { x: 8, y: 16 }, // bottom
  { x: 4, y: 12 }, // bottom left
  { x: 0, y: 8 }, // left
  { x: 4, y: 4 }, // top left
];

const Loader = () => {
  return (
    <main className="p-3 flex items-center justify-center">
      <svg
        viewBox="0 0 20 20"
        fill="currentColor"
        role="status"
        aria-label="Loading"
        width={48}
        height={48}
      >
        {pixels.map((p, i) => (
          <motion.rect
            key={i}
            x={p.x}
            y={p.y}
            width={4}
            height={4}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{
              duration: 0.8,
              times: [0, 0.01, 1],
              ease: "easeInOut",
              delay: i * 0.1,
              repeat: Infinity,
            }}
          />
        ))}
      </svg>
    </main>
  );
};

export default Loader;