import { GitHubCalendar } from "react-github-calendar";

const GitHubContribution = () => {
  return (
    <section className="mt-12 w-full border border-(--color-border) bg-white p-4 sm:p-5">
      <div className="flex justify-center overflow-x-auto text-(--color-primary-text)">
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
