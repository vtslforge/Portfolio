import About from "../components/About";
import AboutSection from "../components/AboutSection";
import Experience from "../components/Experience";
import GitHubContribution from "../components/GitHubContribution";
import Privacy from "../components/Privacy";
import ProjectDeck from "../components/ProjectDeck";
import Skills from "../components/Skills";
import Whyme from "../components/Whyme";

const HomePage = () => {
  return (
    <main className="pb-12 border p-3 border-t-0 border-dotted border-(--color-border)">
      <header>
        <AboutSection />
        <About />
      </header>
      <GitHubContribution />
      <ProjectDeck />
      <Skills/>
      <Experience />
      <Whyme />
      <Privacy />
    </main>
  );
};

export default HomePage;
