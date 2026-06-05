import React, { useState } from "react";
import { FiGithub, FiExternalLink } from "react-icons/fi";

export default function Projects() {
  const projects = [
    {
      title: "Loop Shop",
      description: "A multi-vendor eCommerce platform with Admin, Seller, and Customer roles. Built with ASP.NET Core MVC and SQL Server.",
      tech: ["ASP.NET Core", "SQL Server", "Cloudinary", "EF Core"],
      category: "Web App",
      github: null,
      live: "https://loop.runasp.net/",
    },
    {
      title: "Image Gallery",
      description: "A simple image gallery application where users can upload, view, and manage images. Built using the MERN stack.",
      category: "Web App",
      tech: ["MongoDB", "Express.js", "React", "Node.js", "JWT"],
      live: "https://gallery-client-chi.vercel.app/",
      github: null,
    },
    {
      title: "Tic Tac Toe Game",
      description: "A fun and interactive Tic Tac Toe game built with JavaScript.",
      category: "Mini Project",
      tech: ["JavaScript", "HTML", "CSS"],
      live: "https://saaad-ahmad.github.io/Tic-Tac-Toe/",
      github: "https://github.com/Saaad-Ahmad/Tic-Tac-Toe",
    },
    {
      title: "Rock Paper Scissors",
      description: "A fun and interactive Rock Paper Scissors game built with JavaScript.",
      category: "Mini Project",
      tech: ["JavaScript", "HTML", "CSS"],
      live: "https://saaad-ahmad.github.io/RockPaperScissors/",
      github: "https://github.com/Saaad-Ahmad/RockPaperScissors",
    },
    {
      title: "To-Do List App",
      description: "A simple and efficient To-Do List application built with JavaScript.",
      category: "Mini Project",
      tech: ["JavaScript", "HTML", "CSS"],
      live: "https://saaad-ahmad.github.io/To-Do-List/",
      github: "https://github.com/Saaad-Ahmad/To-Do-List",
    },
    {
      title: "Random Password Generator",
      description: "A simple and efficient Random Password Generator application built with JavaScript.",
      category: "Mini Project",
      tech: ["JavaScript", "HTML", "CSS"],
      live: "https://saaad-ahmad.github.io/RandomPasswordGenrator/",
      github: "https://github.com/Saaad-Ahmad/RandomPasswordGenrator",
    },
    {
      title: "Text to Speech Converter",
      description: "A web application that converts text to speech using JavaScript.",
      category: "Mini Project",
      tech: ["JavaScript", "HTML", "CSS"],
      live: "https://saaad-ahmad.github.io/Text-to-Speech/",
      github: "https://github.com/Saaad-Ahmad/Text-to-Speech",
    },
    {
      title: "QR Code Generator",
      description: "A web application that generates QR codes from user input.",
      category: "Mini Project",
      tech: ["JavaScript", "HTML", "CSS"],
      live: "https://saaad-ahmad.github.io/QR-Code-Generator/",
      github: "https://github.com/Saaad-Ahmad/QR-Code-Generator",
    },
  ];

  const categories = ["All", ...new Set(projects.map((p) => p.category))];
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section
      id="projects"
      className="min-h-screen w-full flex flex-col items-center bg-[#000000] px-[6%] py-16 overflow-hidden"
    >
      <span className="text-xs font-semibold tracking-[0.3em] uppercase text-[#6b6b6b] mb-10">
        My Work
      </span>

      {/* Filter tabs */}
      <div className="flex flex-wrap gap-3 mb-12 justify-center">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`px-5 py-2 rounded-full text-xs font-semibold tracking-widest uppercase
                        border transition-all duration-300 cursor-pointer
                        ${active === cat
                          ? "bg-[#4d122f] border-[#e8a0b4]/40 text-[#f5f0eb]"
                          : "bg-transparent border-[#e8a0b4]/15 text-[#f5f0eb]/50 hover:border-[#e8a0b4]/35 hover:text-[#f5f0eb]"
                        }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-[1200px]">
        {filtered.map((project, index) => (
          <div
            key={index}
            className="group flex flex-col justify-between
                       rounded-2xl border border-[#e8a0b4]/10
                       bg-[#2a0a1a]/20 backdrop-blur-sm
                       p-6 gap-5
                       hover:border-[#e8a0b4]/30 hover:bg-[#2a0a1a]/40
                       hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex flex-col gap-3">
              <h3 className="text-lg font-heading font-bold text-[#f5f0eb] group-hover:text-[#e8a0b4] transition-colors duration-300">
                {project.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#f5f0eb]/60">
                {project.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-full text-xs font-medium
                             text-[#e8a0b4]/80 border border-[#e8a0b4]/20
                             bg-[#4d122f]/30"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-4 pt-2 border-t border-[#e8a0b4]/10">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs font-semibold tracking-wide uppercase
                             text-[#f5f0eb]/50 hover:text-[#f5f0eb] transition-colors duration-300"
                >
                  <FiGithub size={14} />
                  Code
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs font-semibold tracking-wide uppercase
                             text-[#e8a0b4]/60 hover:text-[#e8a0b4] transition-colors duration-300"
                >
                  <FiExternalLink size={14} />
                  Live
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}