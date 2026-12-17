import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const Projects = () => {
  const projectList = [
    {
      id: "agriai",
      title: "AgriAI – Smart Farming Assistant",
      image: "/assets/projects/agriai.png",
      description:
        "An end-to-end intelligent agricultural web platform empowering farmers with computer vision crop disease detection, Scikit-learn harvest yield prediction, live commodity market prices, and multilingual advisory.",
      techStack: [
        "React 18",
        "Flask",
        "TensorFlow",
        "Scikit-Learn",
        "PostgreSQL",
        "i18next",
      ],
      githubUrl: "https://github.com/Aniruddhasain7/Agri-ai",
      liveUrl: "https://agri-ai-5.vercel.app/",
    },
    {
      id: "skycast",
      title: "SkyCast – Real-Time Weather Dashboard",
      image: "/assets/projects/skycast.png",
      description:
        "An interactive dark-glassmorphism weather suite enabling users to detect local conditions, visualize hourly temperature trends and 7-day forecasts, and monitor detailed atmospheric metrics with accessible motion.",
      techStack: [
        "React 19",
        "Vite 8",
        "Tailwind CSS v4",
        "Framer Motion",
        "Open-Meteo API",
      ],
      githubUrl: "https://github.com/Aniruddhasain7/SkyCast",
      liveUrl: "https://skycast5.vercel.app/",
    },
    {
      id: "nexa",
      title: "Nexa – Multimodal Full-Stack AI Assistant",
      image: "/assets/projects/nexa.png",
      description:
        "A MERN-stack generative AI suite enabling users to chat with multi-model Gemini AI, analyze images, live camera captures, and documents in real time, generate AI artwork, and organize all assets in a personal media and files library.",
      techStack: ["MongoDB", "Express", "React", "Node.js", "Gemini AI"],
      githubUrl: "https://github.com/Aniruddhasain7/Nexa",
      liveUrl: "https://nexa-7.vercel.app/",
    },
    {
      id: "docuask",
      title: "DocuAsk – Multimodal RAG Document Q&A Platform",
      image: "/assets/projects/docuask.png",
      description:
        "An AI-powered document intelligence platform enabling users to ingest multi-format files, decode embedded charts and visual diagrams with vision AI, and query content through conversational memory.",
      techStack: [
        "Python",
        "Streamlit",
        "LangChain",
        "Groq AI",
        "ChromaDB",
        "HuggingFace",
      ],
      githubUrl: "https://github.com/Aniruddhasain7/DocuAsk",
      liveUrl: "https://docuask.streamlit.app/",
    },
    {
      id: "expensemate",
      title: "ExpenseMate – AI Finance & Expense Tracker",
      image: "/assets/projects/expensemate.png",
      description:
        "A full-stack MERN financial management platform to track income and expenses, establish category budgets, achieve savings goals, consult an intelligent AI Copilot, and scan receipts via OCR.",
      techStack: [
        "React 19",
        "Node.js",
        "Express",
        "MongoDB",
        "Tailwind CSS",
      ],
      githubUrl: "https://github.com/Aniruddhasain7/ExpenseMate",
      liveUrl: "https://expense-mate-27.vercel.app/",
    },
  ];

  return (
    <section
      id="projects"
      className="relative z-10 py-16 sm:py-24 px-4 sm:px-6 w-full max-w-[1280px] mx-auto"
    >
      <div className="text-center mb-12 flex flex-col items-center w-full">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/40 border border-primary-red/35 text-primary-red font-mono text-xs font-bold uppercase tracking-wider mb-4 shadow-[0_0_15px_rgba(229,9,20,0.18)]">
          <span className="w-1.5 h-1.5 rounded-full bg-primary-red shadow-[0_0_10px_#e50914] animate-pulse-dot"></span>
          <span>Engineered Solutions</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-3 text-center">
          Featured{" "}
          <span className="gradient-red-text drop-shadow-[0_0_20px_rgba(229,9,20,0.35)]">
            Projects
          </span>
        </h2>
        <p className="text-sm sm:text-base text-zinc-400 max-w-[650px] mx-auto text-center leading-relaxed">
          A showcase of{" "}
          <span className="text-primary-red font-semibold">
            production-grade applications
          </span>{" "}
          built to solve concrete challenges across AI, Cloud, and Web.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-20 sm:gap-24 md:gap-28 w-full max-w-[1200px] mx-auto">
        {projectList.map((project) => (
          <div
            key={project.id}
            className="flex flex-col md:flex-row items-center gap-6 md:gap-8 lg:gap-10 transition-all duration-300 group"
          >
            <div className="relative w-full md:w-[56%] lg:w-[58%] flex items-center justify-center flex-shrink-0">
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="w-full h-auto md:max-h-full object-contain rounded-2xl border border-white/10 shadow-[0_12px_30px_rgba(0,0,0,0.65)] transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>

            <div className="flex flex-col flex-1 justify-center w-full">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed text-justify mb-5">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg bg-black/40 border border-primary-red/25 text-white font-mono text-xs font-semibold"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-7 sm:gap-10 lg:gap-12 lg:justify-between pt-4 border-t border-primary-red/15">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 lg:max-w-[186px] inline-flex items-center justify-center gap-2 py-[9.5px] sm:py-[11.5px] px-3 sm:px-4 lg:px-5 rounded-xl text-xs sm:text-sm font-semibold bg-gradient-to-r from-[#e50914] via-[#ff2a2a] to-[#a80000] text-white shadow-[0_4px_20px_rgba(229,9,20,0.4)] hover:shadow-[0_6px_25px_rgba(229,9,20,0.65)] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <FaExternalLinkAlt className="text-xs" />
                  <span>Live Demo</span>
                </a>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 lg:max-w-[186px] inline-flex items-center justify-center gap-2 py-[9.5px] sm:py-[11.5px] px-3 sm:px-4 lg:px-5 rounded-xl text-xs sm:text-sm font-semibold bg-black/40 border border-primary-red/35 text-zinc-200 hover:border-primary-red hover:text-primary-red hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(229,9,20,0.65),0_0_35px_rgba(229,9,20,0.35)] transition-all duration-200"
                >
                  <FaGithub className="text-sm sm:text-base" />
                  <span>Source Code</span>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
