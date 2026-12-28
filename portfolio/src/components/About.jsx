import {
  FaGraduationCap,
  FaMapMarkerAlt,
  FaCode,
  FaRocket,
} from "react-icons/fa";

const About = () => {
  return (
    <section
      id="about"
      className="relative z-10 py-16 sm:py-24 px-4 sm:px-6 w-full max-w-[1280px] mx-auto"
    >
      <div className="text-center mb-12 flex flex-col items-center w-full">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/40 border border-primary-red/35 text-primary-red font-mono text-xs font-bold uppercase tracking-wider mb-4 shadow-[0_0_15px_rgba(229,9,20,0.18)]">
          <span className="w-1.5 h-1.5 rounded-full bg-primary-red shadow-[0_0_10px_#e50914] animate-pulse-dot"></span>
          <span>About Me</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-3 text-center">
          Who I <span className="gradient-red-text drop-shadow-[0_0_20px_rgba(229,9,20,0.35)]">Am</span>
        </h2>
        <p className="text-sm sm:text-base text-zinc-400 max-w-[650px] mx-auto text-center leading-relaxed">
          A quick look into my background, interests, and what I enjoy building.
        </p>
      </div>

      <div className="w-full max-w-[1100px] mx-auto">
        <div className="relative p-6 sm:p-8 md:p-10 grid grid-cols-1 md:grid-cols-[1.6fr_0.9fr] gap-8 md:gap-10 items-center">
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-5">
              Hi, I'm{" "}
              <span className="gradient-red-text drop-shadow-[0_0_15px_rgba(229,9,20,0.35)]">
                Aniruddha Sain
              </span>
            </h3>
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-4">
              I am a <strong className="text-zinc-200 font-semibold">Computer Science & Engineering</strong> student at{" "}
              <strong className="text-zinc-200 font-semibold">NSHM Knowledge Campus</strong> (2023–2027) based in Durgapur, West Bengal.
            </p>
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-4">
              I enjoy building practical software that solves real problems. Whether it is 
              creating intelligent AI-driven applications or developing clean, responsive 
              web experiences, I love turning ideas into working digital products.
            </p>
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
              I focus on writing clean, readable code and constantly learning new things to improve 
              as a developer.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3.5 px-4 py-3.5 rounded-xl border border-white/[0.06] bg-transparent text-sm text-zinc-200 font-medium transition-all hover:border-primary-red/40">
              <FaGraduationCap className="text-primary-red text-base flex-shrink-0" />
              <div className="flex flex-col">
                <span className="text-[11px] uppercase tracking-wider text-zinc-500 font-semibold">Education</span>
                <span>B.Tech in CSE (2023 – 2027)</span>
              </div>
            </div>
            <div className="flex items-center gap-3.5 px-4 py-3.5 rounded-xl border border-white/[0.06] bg-transparent text-sm text-zinc-200 font-medium transition-all hover:border-primary-red/40">
              <FaMapMarkerAlt className="text-primary-red text-base flex-shrink-0" />
              <div className="flex flex-col">
                <span className="text-[11px] uppercase tracking-wider text-zinc-500 font-semibold">Location</span>
                <span>Durgapur, India</span>
              </div>
            </div>
            <div className="flex items-center gap-3.5 px-4 py-3.5 rounded-xl border border-white/[0.06] bg-transparent text-sm text-zinc-200 font-medium transition-all hover:border-primary-red/40">
              <FaCode className="text-primary-red text-base flex-shrink-0" />
              <div className="flex flex-col">
                <span className="text-[11px] uppercase tracking-wider text-zinc-500 font-semibold">Focus</span>
                <span>Web & AI Developer</span>
              </div>
            </div>
            <div className="flex items-center gap-3.5 px-4 py-3.5 rounded-xl border border-white/[0.06] bg-transparent text-sm text-zinc-200 font-medium transition-all hover:border-primary-red/40">
              <FaRocket className="text-primary-red text-base flex-shrink-0" />
              <div className="flex flex-col">
                <span className="text-[11px] uppercase tracking-wider text-zinc-500 font-semibold">Status</span>
                <span>Open to Opportunities</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
