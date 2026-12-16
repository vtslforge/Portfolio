import { GitHubCalendar } from "react-github-calendar";

const GitHubContribution = () => {
  return (
    <section className="mt-12 w-full">
      <span className="flex items-center gap-3">
        <h2 className="text-header text-(--color-header-text) font-poppins">
          GITHUB
        </h2>
        <p className="text-[12px]">@vtslforge</p>
      </span>
      <div className="flex justify-center overflow-x-auto border border-dotted border-(--color-border) py-3 mt-3">
        <GitHubCalendar
          username="vtslforge"
          colorScheme="light"
          blockSize={12}
          blockMargin={3}
          blockRadius={6}
          fontSize={14}
theme={{
            // Inspired by the lush, sunlit ivy foliage:
            // Soft pale sage -> bright leaf green -> deep foliage green -> rich dark ivy
            light: ["#F4F8F1", "#A6D388", "#599A37", "#386C1D", "#1C3C0E"],
          }}
          showTotalCount
        />
      </div>
    </section>
  );
};

export default GitHubContribution;