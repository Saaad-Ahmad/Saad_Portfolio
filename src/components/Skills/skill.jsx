import React from "react";

export default function Skills() {
  const categories = [
    {
      label: "Frontend",
      skills: ["HTML5", "CSS3", "JavaScript", "React", "Tailwind"],
    },
    {
      label: "Backend",
      skills: ["Node.js", "Express", ".NET (ASP.NET Core)"],
    },
    {
      label: "Database",
      skills: ["MySQL", "MongoDB"],
    },
    {
      label: "Other",
      skills: ["C++","Python"],
    },
  ];

  return (
   // Skills.jsx
<section
  id="skills"
  className="min-h-screen  w-full flex flex-col items-center bg-[#000000] px-[6%] py-10 ..."
>
      {/* Section label */}
      <span className="text-xs font-semibold tracking-[0.3em] uppercase text-[#6b6b6b] mb-10">
        Tech Stack
      </span>

      <div className="w-full max-w-[800px] flex flex-col gap-10 text-left">
        {categories.map((cat) => (
          <div key={cat.label} className="flex flex-col gap-4">
            {/* Category label */}
            <span className="text-sm font-semibold text-[#e8a0b4] tracking-wide">
              {cat.label}
            </span>

            {/* Skill badges */}
            <div className="flex flex-wrap gap-3">
              {cat.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 rounded-full text-sm font-medium
                             text-[#f5f0eb]/80 border border-[#e8a0b4]/20
                             bg-[#1a0a0e]/30 backdrop-blur-sm
                             hover:border-[#e8a0b4]/50 hover:text-[#f5f0eb]
                             hover:bg-[#1a0a0e]/60
                             transition-all duration-300 cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}