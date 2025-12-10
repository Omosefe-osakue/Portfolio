"use client";

import { useEffect, useRef } from "react";

export default function About() {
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
      id="about"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-white"
    >
      <div ref={contentRef} className="max-w-4xl mx-auto opacity-0">
        <h2 className="text-4xl sm:text-5xl font-bold text-neutral-900 mb-8 text-center">
          About Me
        </h2>
        <div className="prose prose-lg max-w-none text-neutral-700 space-y-6">
          <p className="text-lg leading-relaxed">
            I'm an aspiring full-stack software engineer based in Birmingham, UK, currently 
            learning and building with modern web technologies. I have a strong foundation in 
            <strong className="text-accent"> Python</strong>, <strong className="text-accent">Java</strong>, 
            {" "}<strong className="text-accent">React</strong>, and <strong className="text-accent">.NET</strong>, 
            with experience applying machine learning to real-world problems like financial risk modeling.
          </p>
          <p className="text-lg leading-relaxed">
            My work spans across different domains:
          </p>
          <ul className="list-disc list-inside space-y-2 text-lg ml-4">
            <li><strong>Web Development:</strong> Building responsive, modern web applications with React and ASP.NET Core MVC</li>
            <li><strong>APIs & Backend:</strong> Designing RESTful APIs with FastAPI and .NET for scalable services</li>
            <li><strong>Machine Learning:</strong> Applying ML models to financial risk assessment and data-driven solutions</li>
            <li><strong>Game Development:</strong> Creating interactive experiences with Python and pygame</li>
            <li><strong>UI Architecture:</strong> Exploring design systems and component-based architectures</li>
          </ul>
          <p className="text-lg leading-relaxed">
            I'm passionate about writing clean, maintainable code and building solutions that solve 
            real problems. Whether it's a credit risk prediction engine, a modern web app, or a 
            game, I enjoy the full development lifecycle from concept to implementation.
          </p>
        </div>
      </div>
    </section>
  );
}

