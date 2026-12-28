import Hero from "./Hero/Hero";
import FlagsRow from "./Hero/FlagsRow";
import Projects from "../Components/Projects/Projects";
import OpenSourceSection from "../Components/Projects/OpenSourceSection";
//import AccordionSection from "../Components/AccordionSection/AccordionSection";


const Home = () => {
  return (
    <div style={{ margin: 0, padding: 0 }}>
      <Hero />
      <FlagsRow />
      <Projects />
      <OpenSourceSection />
      {/* <AccordionSection /> */}
    </div>
  );
};

export default Home;
