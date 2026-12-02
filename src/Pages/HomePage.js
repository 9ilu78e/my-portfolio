import React, { useRef } from "react";
import Navbar from "../Components/Navbar";
import Hero from "../Components/Hero";
import About from "../Components/About";
import Skills from "../Components/TechStack";
import Projects from "../Components/Project";
import Experience from "../Components/Experience";
import Education from "../Components/Education";
import Contact from "../Components/Contact";
import Footer from "../Components/Footer";
import FloatingChat from "../Components/FloatingChat";

const SECTIONS = ["Home", "About", "Skills", "Projects", "Experience", "Education", "Contact"];
const toId = (label) => label.toLowerCase().replace(/\s+/g, "-");

const HomePage = () => {
  const refs = useRef({});

  const scrollToSection = (label) => {
    const el = refs.current[label] || document.getElementById(toId(label));
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const section = (label, children) => (
    <section
      key={label}
      id={toId(label)}
      ref={(el) => (refs.current[label] = el)}
      className="scroll-mt-4"
    >
      {children}
    </section>
  );

  return (
    <div className="page-bg relative overflow-x-clip">
      <div className="aurora" aria-hidden="true" />
      <Navbar sections={SECTIONS} scrollToSection={scrollToSection} />
      <main>
        {section("Home", <Hero onSeeProjects={() => scrollToSection("Projects")} onGetInTouch={() => scrollToSection("Contact")} />)}
        {section("About", <About />)}
        {section("Skills", <Skills />)}
        {section("Projects", <Projects />)}
        {section("Experience", <Experience />)}
        {section("Education", <Education />)}
        {section("Contact", <Contact />)}
      </main>
      <Footer />
      <FloatingChat />
    </div>
  );
};

export default HomePage;
