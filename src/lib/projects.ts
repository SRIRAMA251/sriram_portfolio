export interface ProjectCaseStudy {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  badge: string;
  filterGroups: ("Drupal" | "Migration" | "AEM")[];
  period: string;
  role: string;
  architecture: string;
  accent: string;
  description: string;
  responsibilities: string[];
  contributions: string[];
  stackBreakdown: {
    label: string;
    items: string[];
  }[];
  stack: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  accent: string;
  skills: string[];
}

export interface ExperienceProject {
  name: string;
  architecture: string;
  highlights: string[];
}

export interface ExperienceRole {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  summary: string;
  projects: ExperienceProject[];
}

export const PROFILE = {
  name: "Sriram A",
  shortName: "Sriram A",
  title: "Software Engineer",
  designation: "Software Developer 2 | Drupal Backend Developer",
  tagline:
    "Software Engineer specializing in Drupal backend architecture, PHP, large-scale CMS migrations, and Adobe Experience Manager.",
  location: "Tamil Nadu, India",
  workLocation: "Bangalore, India",
  experienceYears: "3+ Years Experience",
  email: "sriramanandan19@gmail.com",
  phone: "+91 6380497971",
  linkedin: "https://linkedin.com/in/sriram19",
};

export const ABOUT_PARAGRAPHS: string[] = [
  "I am a Software Developer with 3+ years of experience in enterprise CMS development, specializing in Drupal backend development, PHP programming, custom module development, and large-scale CMS migrations.",
  "I have hands-on experience with Drupal 7, Drupal 10, and Drupal 11, along with expertise in Drupal Core APIs, Entity API, Form API, Plugin API, Hooks, Services, Dependency Injection, and Migration API. My experience also includes WordPress to Drupal migrations, REST API integrations, Apache Solr, coupled and decoupled Drupal architectures, and frontend technologies.",
  "In addition to Drupal, I have professional experience working with Adobe Experience Manager (AEM) using Java, Sling Models, OSGi Services, Servlets, and React.js. I actively leverage AI-assisted development tools such as GitHub Copilot, OpenAI Codex, Claude, and Spec Kit to improve development productivity, code quality, and problem-solving.",
];

export const ABOUT_HIGHLIGHTS = [
  { label: "Experience", value: "3+ Years in Enterprise CMS" },
  { label: "Core Stack", value: "Drupal 7 / 10 / 11 · PHP · Solr" },
  { label: "Additional CMS", value: "AEM (Java / React.js) · WordPress" },
  { label: "AI Workflow", value: "Copilot · Codex · Claude · Spec Kit" },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "drupal",
    title: "Drupal Development",
    accent: "#e87c3e",
    skills: [
      "Drupal 7",
      "Drupal 10",
      "Drupal 11",
      "Drupal Core APIs",
      "Entity API",
      "Form API",
      "Plugin API",
      "Hooks & Events",
      "Services",
      "Dependency Injection",
      "Views & Panels",
      "Entity Queries",
      "Configuration Management",
      "Render API",
      "Cache API",
      "Access Control",
      "Custom Module Development",
      "Custom Theme Development",
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    accent: "#38bdf8",
    skills: [
      "PHP",
      "Object-Oriented Programming",
      "SOLID Principles",
      "Design Patterns",
      "Interfaces, Inheritance & Namespaces",
      "Composer",
      "Symfony Components",
      "MySQL",
    ],
  },
  {
    id: "migration",
    title: "Migration & Integration",
    accent: "#f59e0b",
    skills: [
      "Drupal Migration API",
      "Custom Migration Plugins",
      "Source, Process & Destination Plugins",
      "Field Mapping & Data Transformation",
      "Migration Dependencies & Rollback",
      "Migration Validation",
      "WordPress to Drupal Migration",
      "REST APIs",
      "JSON",
      "Third-Party Integrations",
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    accent: "#fb923c",
    skills: [
      "HTML5",
      "CSS3",
      "SCSS",
      "JavaScript",
      "jQuery",
      "AJAX",
      "Twig",
      "Drupal Single Directory Components (SDC)",
      "Responsive Web Development",
      "React.js",
    ],
  },
  {
    id: "search",
    title: "Search & Architecture",
    accent: "#38bdf8",
    skills: [
      "Apache Solr 9",
      "Search API",
      "Solr Indexing",
      "Search Configuration",
      "Query Building",
      "Coupled Drupal Architecture",
      "Decoupled Drupal Architecture",
      "Frontend-Backend Integration",
      "ECM",
      "DAM",
    ],
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    accent: "#e87c3e",
    skills: [
      "Drush",
      "Git",
      "Docker",
      "DDEV",
      "Pantheon",
      "Composer",
      "Postman",
      "Bash",
      "CI/CD",
    ],
  },
  {
    id: "additional-cms",
    title: "Additional CMS",
    accent: "#f59e0b",
    skills: [
      "Adobe Experience Manager (AEM)",
      "Java",
      "Sling Models",
      "OSGi Services",
      "Servlets",
      "Content Fragments",
      "WordPress",
    ],
  },
  {
    id: "ai-tools",
    title: "AI Development Tools",
    accent: "#38bdf8",
    skills: ["GitHub Copilot", "OpenAI Codex", "Claude", "Spec Kit"],
  },
];

export const EXPERIENCE_ROLES: ExperienceRole[] = [
  {
    id: "sd2",
    company: "UST Global",
    role: "Software Developer 2 – Drupal Developer",
    period: "2026 – Present",
    location: "Bangalore, India",
    current: true,
    summary:
      "Primary technical owner leading enterprise Drupal 7 to Drupal 11 migration, custom backend architecture, client collaboration, and production release management.",
    projects: [
      {
        name: "Fluke Process Instruments – Drupal 7 to Drupal 11 Migration",
        architecture: "Coupled Drupal Architecture",
        highlights: [
          "Primary technical owner for the Fluke Process Instruments enterprise platform, leading the Drupal 7 to Drupal 11 migration.",
          "Responsible for migration planning, technical implementation, custom module compatibility, validation, and troubleshooting.",
          "Designing and developing custom Drupal modules using PHP, OOP, Services, Dependency Injection, Entity API, Form API, Hooks, and Events.",
          "Implementing custom migration plugins, field mapping, data transformation, migration dependencies, and validation.",
          "Developing custom themes, Twig templates, and reusable interfaces using Drupal SDC, HTML, CSS, SCSS, JavaScript, and jQuery.",
          "Building REST API integrations using Drupal services, custom controllers, and JSON.",
          "Handling client communication, requirement analysis, technical discussions, debugging, root cause analysis, release management, and production support.",
        ],
      },
    ],
  },
  {
    id: "sd1",
    company: "UST Global",
    role: "Software Developer 1 – Drupal Developer",
    period: "2024 – 2025",
    location: "Bangalore, India",
    summary:
      "Delivered enterprise Drupal migrations, decoupled Solr integrations, WordPress-to-Drupal conversions, and full-stack Adobe Experience Manager (AEM) development.",
    projects: [
      {
        name: "Fluke.com – Drupal 7 to Drupal 10 Migration",
        architecture: "Decoupled Drupal + Apache Solr + ECM/DAM",
        highlights: [
          "Worked as a full-stack Drupal Developer on an enterprise Drupal 7 to Drupal 10 migration supporting a decoupled architecture.",
          "Developed backend functionality, custom pages, reusable blocks, custom modules, and Twig templates.",
          "Created migration scripts for legacy content migration, field mapping, data transformation, and validation.",
          "Worked with ECM and DAM integrations for content indexing and digital asset management workflows.",
          "Supported Apache Solr integration so the frontend application could consume indexed content through Solr endpoints.",
          "Implemented frontend functionality using HTML, CSS, SCSS, JavaScript, jQuery, AJAX, and Twig alongside cross-functional testing and deployment.",
        ],
      },
      {
        name: "Prüftechnik – WordPress to Drupal Migration & Drupal 10 to 11 Upgrade",
        architecture: "WordPress → Drupal + D10 → D11 Upgrade",
        highlights: [
          "Contributed to enterprise website migration from WordPress to Drupal, analyzing content structures and preparing field-mapping documentation.",
          "Developed custom migration scripts for structured content migration and data transformation.",
          "Worked on Drupal 10 to Drupal 11 upgrades, resolving custom module compatibility and third-party integration issues.",
        ],
      },
      {
        name: "HERO – Adobe Experience Manager (AEM)",
        architecture: "Full Stack AEM + React.js",
        highlights: [
          "Worked as a Full Stack AEM Developer building reusable frontend components using React.js.",
          "Developed backend functionality using Java, Sling Models, OSGi Services, and Servlets.",
          "Integrated AEM components with React.js via Content Fragments and REST APIs, handling API connectivity, debugging, and functional testing.",
        ],
      },
    ],
  },
  {
    id: "intern",
    company: "UST Global",
    role: "Software Engineer Intern – Drupal Developer",
    period: "August 2023 – July 2024",
    location: "Bangalore, India",
    summary:
      "Supported enterprise Drupal 7 to Drupal 10 migration initiatives, custom PHP module development, Twig theming, and migration validation.",
    projects: [
      {
        name: "Fluke.com – Drupal 7 to Drupal 10 Migration",
        architecture: "Enterprise CMS Migration Support",
        highlights: [
          "Assisted in developing custom Drupal modules using PHP and Drupal APIs.",
          "Worked on content migration, field mapping, migration validation, and troubleshooting.",
          "Developed and modified Twig templates and frontend components while assisting with debugging and functional testing.",
        ],
      },
    ],
  },
];

export const EDUCATION = {
  degree: "Bachelor of Engineering – Computer Science and Engineering",
  institution: "Karpagam College of Engineering",
  period: "2020 – 2024",
  cgpa: "9.02 / 10",
};

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: "fluke-process-instruments",
    index: "01",
    title: "Fluke Process Instruments",
    subtitle: "Drupal 7 to Drupal 11 enterprise migration in a coupled architecture",
    badge: "Drupal 7 → 11",
    filterGroups: ["Drupal", "Migration"],
    period: "2026 – Present",
    role: "Software Developer 2 · Primary Technical Owner",
    architecture: "Coupled Drupal 11 Architecture",
    accent: "#e87c3e",
    description:
      "End-to-end enterprise platform migration from Drupal 7 to Drupal 11, encompassing migration architecture, custom backend modules, Single Directory Components (SDC), REST API integrations, and production release ownership.",
    responsibilities: [
      "Primary technical owner leading migration planning, technical implementation, and client requirement discussions.",
      "Ensured custom module compatibility, migration validation, root cause analysis, and release coordination.",
    ],
    contributions: [
      "Engineered custom Drupal modules with PHP, OOP, Services, Dependency Injection, Entity API, Form API, Hooks, and Events.",
      "Built custom migration plugins handling source/process/destination mapping, data transformation, dependencies, and validation.",
      "Developed custom themes, Twig templates, and reusable UI components using Drupal SDC, HTML, CSS, SCSS, JavaScript, and jQuery.",
      "Implemented REST API integrations using Drupal services, custom controllers, and JSON.",
    ],
    stackBreakdown: [
      {
        label: "Drupal Backend & Migration",
        items: [
          "Drupal 11",
          "PHP",
          "OOP",
          "Services & DI",
          "Entity & Form API",
          "Hooks & Events",
          "Migration API",
          "REST Controllers",
        ],
      },
      {
        label: "Frontend & Tooling",
        items: ["Twig", "Drupal SDC", "HTML5 / SCSS", "JavaScript / jQuery", "Drush", "Git"],
      },
    ],
    stack: ["Drupal 11", "PHP", "Migration API", "Drupal SDC", "REST APIs"],
  },
  {
    id: "fluke-com",
    index: "02",
    title: "Fluke.com",
    subtitle: "Enterprise Drupal 7 to Drupal 10 decoupled migration & Solr indexing",
    badge: "Drupal 7 → 10",
    filterGroups: ["Drupal", "Migration"],
    period: "2023 – 2025",
    role: "Software Developer 1 & Intern · Full-Stack Drupal Developer",
    architecture: "Decoupled Drupal + Apache Solr + ECM/DAM",
    accent: "#38bdf8",
    description:
      "Large-scale enterprise Drupal 7 to Drupal 10 migration supporting separate frontend and backend codebases, ECM/DAM asset workflows, and Apache Solr search endpoints.",
    responsibilities: [
      "Developed backend functionality, custom pages, reusable blocks, and custom modules across decoupled codebases.",
      "Collaborated with cross-functional teams on integration, testing, debugging, and deployment.",
    ],
    contributions: [
      "Authored legacy content migration scripts with structured field mapping, data transformation, and validation.",
      "Integrated ECM and DAM workflows for enterprise content indexing and digital asset management.",
      "Configured Apache Solr integration so the decoupled frontend could consume indexed content via Solr endpoints.",
      "Built frontend views and interactive components using Twig, HTML, CSS, SCSS, JavaScript, jQuery, and AJAX.",
    ],
    stackBreakdown: [
      {
        label: "Backend, Search & Integration",
        items: [
          "Drupal 10",
          "PHP",
          "Migration Scripts",
          "Apache Solr",
          "Search API",
          "ECM & DAM",
        ],
      },
      {
        label: "Frontend & Templates",
        items: ["Twig", "HTML / CSS / SCSS", "JavaScript", "jQuery", "AJAX"],
      },
    ],
    stack: ["Drupal 10", "Apache Solr", "Decoupled", "ECM / DAM", "Twig & AJAX"],
  },
  {
    id: "pruftechnik",
    index: "03",
    title: "Prüftechnik",
    subtitle: "WordPress to Drupal migration and Drupal 10 to Drupal 11 upgrade",
    badge: "WP → Drupal & D11",
    filterGroups: ["Drupal", "Migration"],
    period: "2024 – 2025",
    role: "Software Developer 1 · Migration & Upgrade Engineer",
    architecture: "Cross-CMS Migration & Core Upgrade",
    accent: "#f59e0b",
    description:
      "Cross-platform enterprise website migration from WordPress to Drupal followed by a core upgrade from Drupal 10 to Drupal 11, ensuring data integrity and module compatibility.",
    responsibilities: [
      "Analyzed legacy WordPress content structures and authored comprehensive field-mapping documentation.",
      "Partnered with developers and stakeholders to validate migrated content and resolve compatibility blockers.",
    ],
    contributions: [
      "Developed custom migration scripts for structured WordPress-to-Drupal content migration and data transformation.",
      "Executed Drupal 10 to Drupal 11 upgrade tasks, resolving custom module deprecations and third-party integration issues.",
      "Validated migrated entities, media references, and taxonomy mappings across staging environments.",
    ],
    stackBreakdown: [
      {
        label: "Migration & Upgrade",
        items: [
          "WordPress to Drupal",
          "Drupal 10 → 11",
          "Custom Migration Plugins",
          "Field Mapping",
          "Data Transformation",
        ],
      },
      {
        label: "Validation & Platform",
        items: ["PHP", "Composer", "Drush", "Third-Party Compatibility"],
      },
    ],
    stack: ["WordPress → Drupal", "Drupal 11", "Migration API", "Composer", "Drush"],
  },
  {
    id: "hero-aem",
    index: "04",
    title: "HERO — Adobe Experience Manager",
    subtitle: "Full-stack AEM development with Java, Sling Models, OSGi & React.js",
    badge: "AEM + React.js",
    filterGroups: ["AEM"],
    period: "2024 – 2025",
    role: "Software Developer 1 · Full Stack AEM Developer",
    architecture: "AEM Backend + React.js Headless/Hybrid",
    accent: "#fb923c",
    description:
      "Enterprise Adobe Experience Manager (AEM) implementation combining Java-based Sling Models, OSGi Services, and Servlets with reusable React.js frontend components.",
    responsibilities: [
      "Owned end-to-end AEM component delivery across backend Java services and React.js frontend interfaces.",
      "Handled API connectivity, debugging, responsive UI enhancements, and functional testing.",
    ],
    contributions: [
      "Built reusable, responsive frontend components in React.js integrated into AEM authoring workflows.",
      "Developed backend business logic using Java, Sling Models, OSGi Services, and Sling Servlets.",
      "Connected AEM components with React.js through structured Content Fragments and REST APIs.",
    ],
    stackBreakdown: [
      {
        label: "AEM Backend",
        items: ["Adobe Experience Manager", "Java", "Sling Models", "OSGi Services", "Servlets"],
      },
      {
        label: "Frontend & APIs",
        items: ["React.js", "Content Fragments", "REST APIs", "JSON", "Responsive UI"],
      },
    ],
    stack: ["AEM", "Java", "Sling Models", "OSGi / Servlets", "React.js"],
  },
];
