import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import AboutMeMain from "./components/aboutMeSection/AboutMeMain";
import ContactMeMain from "./components/contactMeSection/ContactMeMain";
import ExperienceMain from "./components/experienceSection/ExperienceMain";
import FooterMain from "./components/footer/FooterMain";
import HeroGradient from "./components/heroSection/HeroGradient";
import HeroMain from "./components/heroSection/HeroMain";
import NavbarMain from "./components/navbar/NavbarMain";
import ProjectsMain from "./components/projectsSection/ProjectsMain";
import SkillsMain from "./components/skillsSection/SkillsMain";
import SubSkills from "./components/skillsSection/SubSkills";
import SubHeroMain from "./components/subHeroSection/SubHeroMain";

const SectionWrapper = ({ children, id }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 1, 0.3]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 0.9]);

  return (
    <motion.section 
      ref={ref}
      id={id}
      style={{ opacity, scale }}
      className="relative"
    >
      {children}
    </motion.section>
  );
};

function App() {
  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    section?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="font-body text-white relative overflow-hidden">
      <NavbarMain scrollToSection={scrollToSection} />
      <SectionWrapper id="hero">
        <HeroMain scrollToSection={scrollToSection} />
      </SectionWrapper>
      <HeroGradient />
      <SectionWrapper id="subhero">
        <SubHeroMain />
      </SectionWrapper>
      <SectionWrapper id="about">
        <AboutMeMain />
      </SectionWrapper>
      <SectionWrapper id="skills">
        <SkillsMain />
      </SectionWrapper>
      <SubSkills />
      <SectionWrapper id="experience">
        <ExperienceMain />
      </SectionWrapper>
      <SectionWrapper id="projects">
        <ProjectsMain />
      </SectionWrapper>
      <SectionWrapper id="contact">
        <ContactMeMain />
      </SectionWrapper>
      <FooterMain />
    </main>
  );
}

export default App;
