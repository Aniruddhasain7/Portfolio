import { FaGraduationCap } from "react-icons/fa";

const Education = () => {
  const education = [
    {
      institution: "NSHM Knowledge Campus",
      degree: "B.Tech in Computer Science & Engineering",
      period: "Aug 2023 – Jun 2027",
      points: [
        "Rigorous academic curriculum with deep emphasis on Data Structures & Algorithms (DSA), Object-Oriented Programming (OOP), and Database Management Systems (DBMS).",
        "Engaged in hands-on practical labs and project building involving Computer Networks, Operating Systems, and Applied AI.",
      ],
      tags: [
        "DSA",
        "DBMS",
        "Computer Networks",
        "OOP",
        "Operating Systems",
        "Artificial Intelligence",
      ],
    },
  ];

  return (
    <section
      id="education"
      className="relative z-10 py-16 sm:py-24 px-4 sm:px-6 w-full max-w-[1280px] mx-auto"
    >
      <div className="text-center mb-12 flex flex-col items-center w-full">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/40 border border-primary-red/35 text-primary-red font-mono text-xs font-bold uppercase tracking-wider mb-4 shadow-[0_0_15px_rgba(229,9,20,0.18)]">
          <span className="w-1.5 h-1.5 rounded-full bg-primary-red shadow-[0_0_10px_#e50914] animate-pulse-dot"></span>
          <span>Academic Background</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-3 text-center">
          My <span className="gradient-red-text drop-shadow-[0_0_20px_rgba(229,9,20,0.35)]">Education</span>
        </h2>
        <p className="text-sm sm:text-base text-zinc-400 max-w-[650px] mx-auto text-center leading-relaxed">
          My academic foundation in Computer Science & Engineering.
        </p>
      </div>

      <div className="w-full max-w-[1100px] mx-auto">
        <div className="flex flex-col">
          <div className="flex items-center gap-3.5 mb-7">
            <div className="text-primary-red text-2xl">
              <FaGraduationCap />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">Academic Background</h3>
          </div>

          <div className="flex flex-col gap-7">
            {education.map((edu, index) => (
              <div
                key={index}
                className="relative overflow-hidden rounded-[22px] border-l-[3px] border-l-primary-red border-y border-r border-white/[0.06] bg-transparent p-6 sm:p-8 md:p-10 grid grid-cols-1 md:grid-cols-[1.5fr_0.9fr] gap-8 items-center hover:-translate-y-1 hover:border-primary-red hover:border-l-primary-red hover:shadow-[0_0_25px_rgba(229,9,20,0.4),0_0_45px_rgba(229,9,20,0.2)] transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
                    <h4 className="text-lg sm:text-xl font-bold text-white">{edu.institution}</h4>
                    <span className="inline-flex px-3 py-1 rounded-full bg-black/40 border border-primary-red/35 font-mono text-xs text-primary-red font-bold">
                      {edu.period}
                    </span>
                  </div>
                  <div className="text-sm sm:text-base font-semibold text-primary-red mb-4">
                    {edu.degree}
                  </div>
                  <ul className="flex flex-col gap-3 list-none">
                    {edu.points.map((pt, i) => (
                      <li key={i} className="relative pl-4 text-xs sm:text-sm text-zinc-400 leading-relaxed before:content-['▹'] before:absolute before:left-0 before:text-primary-red before:font-bold">
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="md:border-l md:border-white/[0.08] md:pl-8 flex flex-col gap-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                    Key Coursework
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {edu.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-3 py-1.5 rounded-lg bg-black/40 border border-primary-red/20 text-zinc-300 font-mono font-medium hover:border-primary-red/50 hover:text-white transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
