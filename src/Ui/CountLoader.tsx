import { motion } from "framer-motion";

const BAR_HEIGHTS = ["50%", "75%", "100%", "75%", "50%"];

const CountLoader = () => {
  return (
    <div className="flex items-center justify-center">
      <span
        role="status"
        aria-label="Loading"
        className="inline-flex h-6 w-10 items-center"
        style={{ gap: "2.5%" }}
      >
        {BAR_HEIGHTS.map((height, i) => (
          <motion.span
            key={i}
            aria-hidden="true"
            className="inline-block rounded-full bg-amber-500"
            style={{ width: "12.5%", height, originY: 0.5 }}
            animate={{ scaleY: [1, 0.5, 1] }}
            transition={{
              duration: 1,
              ease: "easeInOut",
              repeat: Infinity,
              delay: i * 0.1,
            }}
          />
        ))}
      </span>
    </div>
  );
};

export default CountLoader;