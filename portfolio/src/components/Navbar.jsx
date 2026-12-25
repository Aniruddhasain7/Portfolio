import { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sectionIds = ["home", "about", "skills", "experience", "projects", "contact"];
      const scrollPos = window.scrollY + 140;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    window.addEventListener("keydown", handleKeyDown);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-xs md:hidden"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || menuOpen
            ? "bg-black/90 backdrop-blur-md border-b border-primary-red/20 shadow-[0_8px_30px_rgba(0,0,0,0.8)]"
            : "bg-black/40 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none border-b border-white/5 md:border-transparent"
        }`}
      >
        <nav className="max-w-[1280px] mx-auto px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between md:grid md:grid-cols-[1.85fr_auto_0.15fr]">
          <a
            href="#home"
            onClick={handleLinkClick}
            className="justify-self-start text-lg sm:text-xl font-extrabold tracking-tight text-white hover:opacity-90 transition-opacity"
          >
            Aniruddha
            <span className="text-primary-red drop-shadow-[0_0_12px_rgba(229,9,20,0.7)]">
              .
            </span>
          </a>

          <div className="hidden md:flex items-center justify-center justify-self-center gap-7">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-semibold transition-all duration-200 relative whitespace-nowrap ${
                    isActive
                      ? "text-white after:content-[''] after:absolute after:-bottom-1.5 after:left-0 after:w-full after:h-[2px] after:bg-primary-red after:shadow-[0_0_10px_#e50914]"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          <div className="hidden md:block" />

          <button
            type="button"
            className="md:hidden w-11 h-11 rounded-xl border border-primary-red/30 bg-black/70 text-zinc-200 flex items-center justify-center active:scale-95 hover:border-primary-red hover:text-primary-red transition-all cursor-pointer"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
          >
            {menuOpen ? <FaTimes className="text-lg" /> : <FaBars className="text-lg" />}
          </button>
        </nav>

        <div
          id="mobile-nav-menu"
          className={`md:hidden overflow-hidden transition-all duration-300 ease-out bg-black/95 border-primary-red/15 ${
            menuOpen ? "max-h-[420px] opacity-100 border-t" : "max-h-0 opacity-0 border-t-0 pointer-events-none"
          }`}
        >
          <div className="px-4 py-3 flex flex-col gap-1.5">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className={`min-h-[44px] px-4 py-2.5 rounded-xl flex items-center justify-between text-[0.95rem] font-semibold transition-all active:scale-[0.99] ${
                    isActive
                      ? "text-white bg-primary-red/15 border border-primary-red/40 shadow-[0_0_16px_rgba(229,9,20,0.18)]"
                      : "text-zinc-300 border border-transparent hover:text-white hover:bg-white/5"
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-red shadow-[0_0_8px_#e50914]" />
                  )}
                </a>
              );
            })}
          </div>
        </div>
      </header>
    </>
  );
};

export default Navbar;
