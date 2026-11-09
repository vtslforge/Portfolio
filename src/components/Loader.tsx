
const Loader = () => {
  const words = ["L", "o", "a", "d", "i", "n", "g", ".", ".", "."];

  const colors = [
    "#5d762e",
    "#66792d",
    "#737a2b",
    "#83722a",
    "#936b28",
    "#a06427",
    "#a65324",
    "#a65324",
    "#a65324",
    "#a65324",
  ];

  return (
    <main className="flex justify-center items-center">
      {words.map((word, index) => (
        <span
          key={index}
          style={{ color: colors[index] }}
          className="animate-pulse"
        >
          {word}
        </span>
      ))}
    </main>
  );
};

export default Loader;
