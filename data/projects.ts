export type ProjectCategory = 
  | "ML / Data" 
  | "Web Apps" 
  | "Games" 
  | "APIs / Utilities" 
  | "Academic";

export interface Project {
  name: string;
  slug: string;
  description: string;
  techStack: string[];
  category: ProjectCategory;
  repoUrl: string;
  highlighted: boolean;
  features?: string[];
}

export const projects: Project[] = [
  {
    name: "QuantRiskFlow",
    slug: "quantriskflow",
    description: "A credit risk assessment system that simulates financial data, engineers risk features, trains ML models, and exposes a REST API for credit risk scoring.",
    techStack: ["Python", "FastAPI", "scikit-learn", "pandas", "NumPy", "joblib"],
    category: "ML / Data",
    repoUrl: "https://github.com/Omosefe-osakue/QuantRiskFlow",
    highlighted: true,
    features: [
      "ML model training for credit risk prediction",
      "REST API for risk scoring",
      "Financial data simulation and feature engineering"
    ]
  },
  {
    name: "ERP System UI Library",
    slug: "erp-ui-library",
    description: "An ERP System UI Library built with Standard ML (SML) and GTK through Giraffe bindings. A modular, maintainable user interface library inspired by modern UI component architecture.",
    techStack: ["Standard ML", "GTK", "Giraffe"],
    category: "Academic",
    repoUrl: "https://github.com/Omosefe-osakue/FinalDissersationRepo",
    highlighted: true,
    features: [
      "Component hierarchy: pages, layout components, design tokens",
      "Strong focus on structure, clarity, and documentation",
      "Functional programming approach to UI architecture"
    ]
  },
  {
    name: "Weather App",
    slug: "weather-app",
    description: "A weather application built using ASP.NET Core MVC, demonstrating full-stack web development with .NET framework.",
    techStack: ["C#", "ASP.NET Core MVC", "HTML", "CSS", "JavaScript"],
    category: "Web Apps",
    repoUrl: "https://github.com/Omosefe-osakue/weatherApp",
    highlighted: true,
    features: [
      "ASP.NET Core MVC architecture",
      "Integration of frontend and backend",
      "Modern web application structure"
    ]
  },
  {
    name: "Space Invasion",
    slug: "space-invasion",
    description: "A 2D space shooter game built with Python's pygame module, featuring player and enemy spaceships, bullet mechanics, sound effects, and scoring system.",
    techStack: ["Python", "pygame"],
    category: "Games",
    repoUrl: "https://github.com/Omosefe-osakue/Space-Invasion",
    highlighted: true,
    features: [
      "2D game mechanics and collision detection",
      "Sound effects and background music",
      "Scoring system and game over screen"
    ]
  },
  {
    name: "To-Do List App",
    slug: "todo-list-app",
    description: "A to-do list web application with component-based frontend architecture, demonstrating UI state management and basic CRUD operations.",
    techStack: ["React", "JavaScript", "HTML", "CSS"],
    category: "Web Apps",
    repoUrl: "https://github.com/Omosefe-osakue/To_Do_List_App",
    highlighted: false,
    features: [
      "Component-based React architecture",
      "Task CRUD operations",
      "UI state management"
    ]
  },
  {
    name: "Currency Converter API",
    slug: "currency-converter-api",
    description: "A simple currency conversion API project demonstrating backend service design and API structure.",
    techStack: ["Python", "API"],
    category: "APIs / Utilities",
    repoUrl: "https://github.com/Omosefe-osakue/Currency_Converter_API",
    highlighted: false,
    features: [
      "RESTful API design",
      "Currency conversion logic",
      "Backend service architecture"
    ]
  },
  {
    name: "Hotel Management System",
    slug: "hotel-management-system",
    description: "A hotel management system concept for handling reservations, rooms, customers, and business operations.",
    techStack: ["Python", "Management System"],
    category: "Web Apps",
    repoUrl: "https://github.com/Omosefe-osakue/maxwells-inn-hms",
    highlighted: false,
    features: [
      "Business application structure",
      "Management system design",
      "Structured data handling"
    ]
  },
  {
    name: "Bank Simulation",
    slug: "bank-simulation",
    description: "A Python-based bank simulation (CLI-style) handling accounts, balances, and transactions with core Python programming principles.",
    techStack: ["Python"],
    category: "APIs / Utilities",
    repoUrl: "https://github.com/Omosefe-osakue/bank_simulation",
    highlighted: false,
    features: [
      "Core Python programming",
      "Data modeling and control flow",
      "CLI application structure"
    ]
  }
];

export const categories: ProjectCategory[] = [
  "ML / Data",
  "Web Apps",
  "Games",
  "APIs / Utilities",
  "Academic"
];

