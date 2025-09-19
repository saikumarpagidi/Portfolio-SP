import HeroText from "./HeroText";
import HeroPic from "./HeroPic";

const HeroMain = ({ scrollToSection }) => {
  return (
    <div className="pt-40 pb-16">
      <div className="flex md:flex-row sm:flex-col max-w-[1200px] mx-auto justify-between items-center relative px-4">
        <HeroText scrollToSection={scrollToSection} />
        <HeroPic />
      </div>
    </div>
  );
};

export default HeroMain;
