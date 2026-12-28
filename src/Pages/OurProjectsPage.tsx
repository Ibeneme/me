
import BlogHero from "../Components/BlogHero/BlogHero";
import CurrentlySection from "../Components/Projects/CurrentlySection";
import Projects from "../Components/Projects/Projects";
import OpenSourceSection from "../Components/Projects/OpenSourceSection";

const OurProjectsPage = () => {
  return (
    <div>
      <BlogHero title={`2025" - 26`} />
      <Projects />
      <CurrentlySection />
      <OpenSourceSection />
    </div>
  );
};

export default OurProjectsPage;
