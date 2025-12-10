"use client";

import { useEffect, useRef } from "react";

interface SkillGroup {
  title: string;
  skills: string[];
}

const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    skills: ["Python", "Java", "JavaScript", "TypeScript", "C#", "Standard ML (SML)", "HTML", "CSS"],
  },
  {
    title: "Frameworks & Libraries",
    skills: ["React", ".NET / ASP.NET Core MVC", "FastAPI", "scikit-learn", "pygame", "Tailwind CSS"],
  },
  {
    title: "Tools & Other",
    skills: ["Git", "Figma", "Sphinx", "pandas", "NumPy"],
  },
];

export default function Skills() {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-slide-up");
          }
        });
      },
      { threshold: 0.1 }
    );

    if (contentRef.current) {
      observer.observe(contentRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="skills"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-neutral-50"
    >
      <div ref={contentRef} className="max-w-6xl mx-auto opacity-0">
        <h2 className="text-4xl sm:text-5xl font-bold text-neutral-900 mb-12 text-center">
          Skills & Tech Stack
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillGroups.map((group, index) => (
            <div
              key={group.title}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <h3 className="text-2xl font-semibold text-neutral-900 mb-4 text-accent">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 bg-neutral-100 text-neutral-700 rounded-lg text-sm font-medium hover:bg-accent hover:text-white transition-colors duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

