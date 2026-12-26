/**
 * Projects & case studies.
 *
 * The first project is the featured one (large section on the home page);
 * the rest appear in the "collection" carousel. Every project also gets a
 * full case-study page at /work/[slug].
 *
 * Only include facts you can stand behind. `mockup` picks an illustrative
 * interface drawn in code; to use real screenshots, drop images into
 * /public/projects and set `images`.
 */
export type MockupKind = "dashboard" | "commerce" | "consolidation" | "modernization";

export type Project = {
  slug: string;
  name: string;
  /** Two-line display title used in large headings. */
  display: [string, string];
  tagline: string;
  category: string;
  context: string;
  year: string;
  accent: "ice" | "cyan" | "violet";
  mockup: MockupKind;
  images?: { src: string; alt: string }[];
  summary: string;
  problem: string;
  solution: string;
  features: string[];
  responsibilities: string[];
  highlights: { title: string; body: string }[];
  outcomes?: string[];
  tags: string[];
  stack: string[];
  links: { github?: string; live?: string };
  confidential?: boolean;
};

export const projects: Project[] = [
  {
    slug: "dealer-process-outsourcing-platform",
    name: "Bundle Dealer Process Outsourcing Platform",
    display: ["Dealer Process", "Platform."],
    tagline: "A configurable B2B platform for managing dealer operations, workflows and business activities.",
    category: "B2B Platform",
    context: "Selected project",
    year: "2025",
    accent: "ice",
    mockup: "dashboard",
    confidential: true,
    summary:
      "A B2B dealer management and business process outsourcing platform for managing dealer operations, workflows and business activities.",
    problem:
      "Dealer operations involve many workflows that differ between business units. Hard-coding each variation turns every change into a development task, and read-heavy screens must stay fast without overloading the transactional database.",
    solution:
      "Application modules are managed through database-driven settings. ASP.NET Core Web APIs carry the business logic, SQL Server handles transactional operations and MongoDB serves selected read-focused queries. Redis caches frequently requested data and JWT-based access controls protect the APIs.",
    features: [
      "Configurable application modules managed through database-driven settings",
      "Dealer operations, workflows and business-activity management",
      "React and TypeScript screens integrated with backend services",
      "JWT-based access controls",
      "Redis caching for frequently requested data",
    ],
    responsibilities: [
      "Developed backend functionality using ASP.NET Core Web APIs and C#",
      "Worked on configurable application modules managed through database-driven settings",
      "Built React and TypeScript screens and integrated them with backend services",
      "Used SQL Server for transactional operations and MongoDB for selected read-focused queries",
      "Worked with Redis caching for frequently requested application data and JWT-based access controls",
    ],
    highlights: [
      {
        title: "Polyglot persistence",
        body: "SQL Server for consistency-critical writes; MongoDB for read-focused queries where a document shape fits better than joins.",
      },
      {
        title: "Configuration over code",
        body: "Module behaviour is stored as data, so many change requests become configuration updates instead of releases.",
      },
      {
        title: "Cache-first hot paths",
        body: "Redis sits in front of frequently requested data so common screens stay responsive as usage grows.",
      },
    ],
    tags: ["Backend development", "React & TypeScript", "Data architecture"],
    stack: ["C#", "ASP.NET Core", "Web API", "React", "TypeScript", "SQL Server", "MongoDB", "EF Core", "Redis", "JWT", "Azure"],
    links: {},
  },
  {
    slug: "softoreview",
    name: "SoftoReview — Business Software Reviews",
    display: ["SoftoReview", "Platform."],
    tagline: "A live review and comparison platform for business software, where no vendor can pay to rank higher.",
    category: "Web Platform · Client project",
    context: "Client project",
    year: "2026",
    accent: "violet",
    mockup: "dashboard",
    summary:
      "SoftoReview helps teams compare business software using reviews from people who use it at work. Buyers browse categories, check ratings and prices, and read buying guides; vendors list their software for free and manage it from a dashboard.",
    problem:
      "Software review sites often let vendors pay for better placement, which makes rankings hard to trust. A fair alternative has to serve two audiences — buyers and vendors — load quickly on every category and product page, and be easy for search engines and AI assistants to read.",
    solution:
      "A Next.js App Router front end on Vercel talks to a .NET 10 Web API, which holds the business logic and stores listings, reviews and vendor data in PostgreSQL. Category, product and guide pages are pre-rendered and served from the edge cache, then refreshed in the background so content stays current without slowing pages down. Public pages, the vendor dashboard and the admin area are kept separate. Vendors can go live straight away by adding an embeddable widget to their own site, or ask for a manual review instead. Structured data and a sitemap describe every page to search engines.",
    features: [
      "Software directory with 41 category and sub-category pages across eight groups",
      "Product pages with ratings, pricing and reviews",
      "Review submission for people who use the software at work",
      "Free vendor listings with a self-serve dashboard",
      "Embeddable review widget for vendor websites",
      "Buying guides that help teams choose between tools",
      "Site search, sitemap and schema.org structured data",
    ],
    responsibilities: [
      "Designed the system architecture: Next.js front end, .NET 10 Web API and PostgreSQL",
      "Built the backend API with .NET 10 and the front end with Next.js and React",
      "Modelled listings, reviews, categories and vendor accounts in PostgreSQL",
      "Deployed the front end on Vercel",
      "Planned the caching approach so pages stay fast as the catalog grows",
      "Designed the buyer, vendor and admin areas with separate access",
      "Set up search-engine optimization: metadata, structured data, sitemap and crawler rules",
    ],
    highlights: [
      {
        title: "Separate front end and API",
        body: "Next.js handles pages and SEO while a .NET 10 Web API owns the business rules and PostgreSQL data, so each side can change and scale on its own.",
      },
      {
        title: "Pre-rendered and cached",
        body: "Pages are generated ahead of time and served from Vercel's edge cache, then refreshed in the background, so visitors get fast pages without the content going stale.",
      },
      {
        title: "Built to be found",
        body: "Schema.org data, a search action, a full sitemap and explicit crawler rules make every page easy for search engines and AI assistants to read.",
      },
    ],
    tags: ["Solution architecture", ".NET 10 & Next.js", "PostgreSQL"],
    stack: [".NET 10", "ASP.NET Core", "Web API", "C#", "PostgreSQL", "Next.js", "React", "Vercel", "Schema.org"],
    links: { live: "https://softoreview.com/" },
  },
  {
    slug: "unified-operations-application",
    name: "Unified Operations Application",
    display: ["Unified", "Operations."],
    tagline: "Four separate application modules consolidated into one database-driven application.",
    category: "Enterprise · Modernization",
    context: "ibex Global",
    year: "2024",
    accent: "cyan",
    mockup: "consolidation",
    confidential: true,
    summary:
      "A business application for global clients, consolidated from four separately maintained modules into a single, unified, database-driven application.",
    problem:
      "Four modules with overlapping logic were maintained and released separately. Fixes had to be repeated, releases needed coordination, and the database took repeated reads for the same frequently accessed data.",
    solution:
      "The modules were consolidated into one application whose differences are expressed through database-driven configuration. Backend modules follow Clean Architecture and SOLID principles behind ASP.NET Core Web APIs, with React and TypeScript on the front end, and Redis caching for frequently accessed data.",
    features: [
      "One application replacing four separately maintained modules",
      "Database-driven configuration for module differences",
      "JWT and OAuth 2.0 authentication with role-based authorization",
      "REST and SOAP integrations with external systems",
      "Unit and integration tests for critical business logic and API endpoints",
    ],
    responsibilities: [
      "Contributed to consolidating four modules into a unified application",
      "Designed and implemented backend modules and API endpoints",
      "Introduced Redis caching for frequently accessed data",
      "Implemented authentication and role-based authorization",
      "Wrote unit and integration tests; investigated production issues across layers",
    ],
    highlights: [
      {
        title: "Clean Architecture",
        body: "Business rules kept independent of frameworks and data access, following SOLID principles.",
      },
      {
        title: "Redis caching",
        body: "Frequently accessed data served from cache, reducing database load by approximately 40% in the relevant workflows.",
      },
      {
        title: "Simpler releases",
        body: "One application meant simpler maintenance and release activities than four separate modules.",
      },
    ],
    outcomes: [
      "~40% lower database load in the workflows where Redis caching was introduced",
      "Maintenance and release activities simplified from four modules to one application",
    ],
    tags: ["Consolidation", "Redis caching", "Clean Architecture"],
    stack: ["ASP.NET Core", "C#", "React", "TypeScript", "Redis", "SQL Server", "PostgreSQL", "JWT", "OAuth 2.0"],
    links: {},
  },
  {
    slug: "legacy-application-modernization",
    name: "Legacy Application Modernization",
    display: ["Legacy", "Modernized."],
    tagline: "Moving established .NET Framework and MVC applications forward without stopping the business.",
    category: "Enterprise · .NET",
    context: "K2 Technologies",
    year: "2023",
    accent: "violet",
    mockup: "modernization",
    confidential: true,
    summary:
      "Feature development and modernization work on established business applications built with C#, .NET Framework and ASP.NET MVC.",
    problem:
      "Long-running business applications still had to gain new features, while their legacy components were getting harder to maintain — and existing business workflows could not be disrupted.",
    solution:
      "New features were delivered alongside careful modernization of legacy components: reusable components built with object-oriented principles and common design patterns, plus stored procedures and T-SQL queries to support new requirements.",
    features: [
      "New application features on ASP.NET MVC and .NET Framework",
      "Modernized legacy components for maintainability",
      "Reusable components using OOP and design patterns",
      "Stored procedures, T-SQL queries and database objects",
    ],
    responsibilities: [
      "Developed and maintained business applications with C#, .NET Framework and ASP.NET MVC",
      "Contributed to modernizing legacy application components",
      "Created and maintained database objects, stored procedures and T-SQL queries",
      "Collaborated with remote teams to investigate issues and resolve defects",
    ],
    highlights: [
      {
        title: "Safe change",
        body: "Features shipped while existing business workflows kept running as before.",
      },
      {
        title: "Reusable components",
        body: "Object-oriented principles and design patterns turned repeated code into shared building blocks.",
      },
      {
        title: "Database work",
        body: "Stored procedures and T-SQL queries designed to support new application requirements.",
      },
    ],
    tags: ["Modernization", "ASP.NET MVC", "T-SQL"],
    stack: ["C#", ".NET Framework", "ASP.NET MVC", "SQL Server", "T-SQL"],
    links: {},
  },
  {
    slug: "restore-ecommerce-store",
    name: "Restore — E-Commerce Store",
    display: ["Restore", "Store."],
    tagline: "A full-stack online store with catalog, cart and order flow, deployed on Azure.",
    category: "E-Commerce · Personal build",
    context: "Personal project",
    year: "2023",
    accent: "ice",
    mockup: "commerce",
    summary:
      "A full-stack e-commerce web application with product management, cart functionality and order flow, built on an ASP.NET Core Web API and deployed to Microsoft Azure.",
    problem:
      "An online store needs a catalog that is quick to browse, a cart that persists, and secure user-specific operations — served from an API other clients could reuse.",
    solution:
      "An ASP.NET Core Web API organized with clean architecture exposes catalog, basket and order endpoints backed by SQL Server. JWT authentication secures user operations, a single-page front end consumes the API, and the app runs on Azure.",
    features: [
      "Product catalog with search and filtering",
      "Shopping cart and order management",
      "RESTful API with clean architecture",
      "JWT authentication and secure API access",
      "Deployed on Microsoft Azure",
    ],
    responsibilities: [
      "Designed the REST API and data model",
      "Implemented authentication and authorization",
      "Built the client application against the API",
      "Deployed the application to Azure",
    ],
    highlights: [
      { title: "API-first", body: "The storefront is one client of a clean REST API that a mobile app could reuse." },
      { title: "Layered backend", body: "Thin controllers with business rules and data access in separate, testable layers." },
      { title: "Cloud deployed", body: "Running on Azure with SQL-backed persistence." },
    ],
    tags: ["E-commerce", "REST API", "Azure"],
    stack: ["ASP.NET Core", "C#", "Angular", "TypeScript", "SQL Server", "JWT", "Azure"],
    links: { live: "https://restore-course.azurewebsites.net/" },
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
