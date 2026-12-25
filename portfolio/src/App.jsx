import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import EducationExperience from "./components/EducationExperience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import { FaArrowUp } from "react-icons/fa";

function App() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center w-full overflow-x-hidden bg-black text-[#f8fafc]">
      <Navbar />
      <main className="w-full flex flex-col items-center justify-center relative z-10">
        <Hero />
        <About />
        <Skills />
        <EducationExperience />
        <Projects />
        <Contact />
      </main>
      <p className="relative z-10 pb-8 pt-4 px-4 text-center text-zinc-500 text-xs">
        © {currentYear} Aniruddha Sain. All rights reserved.
      </p>

      <button
        type="button"
        className={`fixed bottom-[30px] right-5 md:left-[30px] md:right-auto w-11 h-11 md:w-12 md:h-12 rounded-full bg-[#0a0a0a]/90 border border-primary-red text-primary-red flex items-center justify-center cursor-pointer z-50 backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.85)] transition-all duration-300 hover:bg-primary-red hover:text-white hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(229,9,20,0.5)] ${
          showBackToTop
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-5 pointer-events-none"
        }`}
        onClick={scrollToTop}
        aria-label="Scroll to top"
        title="Scroll to top"
      >
        <FaArrowUp />
      </button>
    </div>
  );
}

export default App;
