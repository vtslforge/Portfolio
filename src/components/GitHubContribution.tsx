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
            light: ["#F8F5F6", "#CDA8B0", "#A76B7B", "#965064", "#603344"],
          }}
          showTotalCount
        />
      </div>
    </section>
  );
};

export default GitHubContribution;
