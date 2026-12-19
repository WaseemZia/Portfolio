/**
 * Expertise tabs (the "01 / What I build" section) and the stack list.
 * Everything here comes from the CV.
 */
export type ExpertiseTab = {
  id: string;
  tab: string;
  title: [string, string];
  intro: string;
  items: { title: string; body: string }[];
  chips: string[];
  /** Which floating panel set the 3D scene shows for this tab. */
  scene: "api" | "data" | "app" | "cloud";
};

export const expertise: ExpertiseTab[] = [
  {
    id: "backend",
    tab: "Backend & APIs",
    title: ["APIs & backend", "services."],
    intro:
      "Reliable services that the rest of the business can build on — designed with clean boundaries, secured end to end and easy for the next developer to extend.",
    items: [
      { title: "RESTful APIs", body: "ASP.NET Core Web API, Entity Framework Core, ADO.NET and LINQ." },
      { title: "Authentication & authorization", body: "JWT, OAuth 2.0 and role-based access for pages, APIs and operations." },
      { title: "Third-party integrations", body: "REST and SOAP integrations with external systems." },
    ],
    chips: ["C#", ".NET 6/7/8", "ASP.NET Core", "EF Core", "JWT", "OAuth 2.0"],
    scene: "api",
  },
  {
    id: "data",
    tab: "Data & Performance",
    title: ["Faster data.", "Lighter load."],
    intro:
      "Data models shaped around real workflows, and performance work that starts with measuring — then fixes the actual bottleneck.",
    items: [
      { title: "Database design", body: "SQL Server and PostgreSQL for transactions, MongoDB for read-focused views." },
      { title: "Redis caching", body: "Cut database load by roughly 40% in the workflows where it was introduced." },
      { title: "Query optimization", body: "Indexing, stored procedures, T-SQL tuning and performance troubleshooting." },
    ],
    chips: ["SQL Server", "PostgreSQL", "MongoDB", "Redis", "T-SQL"],
    scene: "data",
  },
  {
    id: "fullstack",
    tab: "Business Applications",
    title: ["Business apps,", "end to end."],
    intro:
      "From requirements to release: backend modules, React and TypeScript screens, and an architecture that keeps the codebase healthy as it grows.",
    items: [
      { title: "React & TypeScript screens", body: "Operational UIs integrated cleanly with backend services." },
      { title: "Clean Architecture & SOLID", body: "Object-oriented design, design patterns, dependency injection and middleware." },
      { title: "Modernization", body: "Consolidated four modules into one database-driven app; modernized legacy MVC code." },
    ],
    chips: ["React", "TypeScript", "Clean Architecture", "SOLID", "ASP.NET MVC"],
    scene: "app",
  },
  {
    id: "cloud",
    tab: "Cloud & Delivery",
    title: ["From commit", "to production."],
    intro:
      "Shipping is part of the job. I deploy to Azure, contribute to CI/CD pipelines and stay with the product through release and production support.",
    items: [
      { title: "Microsoft Azure", body: "Application deployment and cloud-hosted services." },
      { title: "CI/CD & Azure DevOps", body: "Build and release pipelines, Git and GitHub workflows." },
      { title: "Quality & support", body: "Unit and integration tests, code reviews, debugging and production support." },
    ],
    chips: ["Azure", "Azure DevOps", "CI/CD", "Docker", "Git"],
    scene: "cloud",
  },
];

/** Stack list from the CV — used in the About section marquee. */
export const stackRows = [
  ["C#", ".NET 8", "ASP.NET Core", "Web API", "Entity Framework Core", "LINQ", "ADO.NET", "ASP.NET MVC"],
  ["SQL Server", "PostgreSQL", "MongoDB", "Redis", "React", "TypeScript", "JavaScript", "Azure"],
];

export const skillGroups = [
  { title: "Backend", items: [".NET 6/7/8", "ASP.NET Core", "ASP.NET MVC", ".NET Framework", "Web API", "ADO.NET", "EF Core", "LINQ"] },
  { title: "Databases", items: ["SQL Server", "PostgreSQL", "MongoDB", "Redis"] },
  { title: "Frontend", items: ["React.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "Bootstrap"] },
  { title: "Design", items: ["OOP", "SOLID", "Clean Architecture", "Design Patterns", "Dependency Injection", "Middleware"] },
  { title: "Security", items: ["JWT", "OAuth 2.0", "Role-based authorization", "REST", "SOAP"] },
  { title: "Cloud & DevOps", items: ["Microsoft Azure", "Azure DevOps", "CI/CD", "Docker fundamentals", "Git", "GitHub"] },
  { title: "Practices", items: ["Agile / Scrum", "Unit testing", "Integration testing", "Code reviews", "Production support"] },
];
