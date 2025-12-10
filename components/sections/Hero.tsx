"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in");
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

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-neutral-50 to-neutral-100"
    >
      <div ref={contentRef} className="max-w-4xl mx-auto text-center space-y-8 opacity-0">
        <div className="space-y-4">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-neutral-900 tracking-tight">
            Omosefe{" "}
            <span className="text-accent">Osakue</span>
          </h1>
          <p className="text-xl sm:text-2xl text-neutral-600 font-medium">
            Aspiring Full Stack Software Engineer
          </p>
          <p className="text-lg sm:text-xl text-neutral-500 max-w-2xl mx-auto">
            Building web applications, APIs, and ML-driven solutions with Python, React, and .NET
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
          <button
            onClick={scrollToProjects}
            className="px-8 py-3 bg-accent text-white rounded-lg font-semibold hover:bg-accent-dark transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            View Projects
          </button>
          <button
            onClick={scrollToContact}
            className="px-8 py-3 bg-transparent border-2 border-accent text-accent rounded-lg font-semibold hover:bg-accent hover:text-white transition-all duration-300 transform hover:scale-105"
          >
            Contact Me
          </button>
        </div>

        <div className="pt-8">
          <p className="text-sm text-neutral-400 mb-2">📍 Birmingham, UK</p>
        </div>
      </div>
    </section>
  );
}

