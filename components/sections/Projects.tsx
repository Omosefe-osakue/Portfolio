"use client";

import { useState, useEffect, useRef } from "react";
import { projects, categories, type Project, type ProjectCategory } from "@/data/projects";

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | "All">("All");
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

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  const highlightedProjects = filteredProjects.filter((p) => p.highlighted);
  const otherProjects = filteredProjects.filter((p) => !p.highlighted);

  return (
    <section
      id="projects"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-white"
    >
      <div ref={contentRef} className="max-w-7xl mx-auto opacity-0">
        <h2 className="text-4xl sm:text-5xl font-bold text-neutral-900 mb-4 text-center">
          Projects
        </h2>
        <p className="text-lg text-neutral-600 text-center mb-12 max-w-2xl mx-auto">
          A collection of my work across web development, machine learning, games, and more
        </p>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button
            onClick={() => setSelectedCategory("All")}
            className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 ${
              selectedCategory === "All"
                ? "bg-accent text-white shadow-lg"
                : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
            }`}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-accent text-white shadow-lg"
                  : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="space-y-12">
          {/* Highlighted Projects */}
          {highlightedProjects.length > 0 && (
            <div>
              <h3 className="text-2xl font-semibold text-neutral-800 mb-6">
                Featured Projects
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {highlightedProjects.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>
            </div>
          )}

          {/* Other Projects */}
          {otherProjects.length > 0 && (
            <div>
              {highlightedProjects.length > 0 && (
                <h3 className="text-2xl font-semibold text-neutral-800 mb-6">
                  Other Projects
                </h3>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {otherProjects.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>
            </div>
          )}

          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-neutral-500 text-lg">
                No projects found in this category.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="bg-neutral-50 rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-neutral-200">
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-xl font-bold text-neutral-900">{project.name}</h3>
        <span className="px-2 py-1 bg-accent/10 text-accent text-xs font-semibold rounded">
          {project.category}
        </span>
      </div>
      <p className="text-neutral-600 mb-4 leading-relaxed">{project.description}</p>
      
      {project.features && project.features.length > 0 && (
        <ul className="list-disc list-inside space-y-1 mb-4 text-sm text-neutral-700 ml-2">
          {project.features.map((feature, idx) => (
            <li key={idx}>{feature}</li>
          ))}
        </ul>
      )}

      <div className="flex flex-wrap gap-2 mb-4">
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className="px-2.5 py-1 bg-white text-neutral-600 rounded text-xs font-medium border border-neutral-200"
          >
            {tech}
          </span>
        ))}
      </div>

      <a
        href={project.repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-accent font-semibold hover:text-accent-dark transition-colors duration-300"
      >
        View on GitHub
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
          />
        </svg>
      </a>
    </div>
  );
}

