/**
 * Career timeline. Newest first. Add, remove or edit entries freely —
 * the Experience section renders whatever is in this array.
 */
export type Role = {
  company: string;
  role: string;
  period: string;
  location?: string;
  summary: string;
  highlights: string[];
  stack: string[];
  current?: boolean;
};

export const experience: Role[] = [
  {
    company: "CreamerzSoft",
    role: "Senior Software Engineer",
    period: "Mar 2025 — Present",
    current: true,
    summary:
      "Working directly with clients and internal stakeholders to turn business requirements into shipped backend services and application features.",
    highlights: [
      "Design and maintain RESTful APIs and backend services in C#, ASP.NET Core, EF Core and ADO.NET.",
      "Model business workflows across SQL Server and PostgreSQL, using MongoDB for selected read-heavy operations.",
      "Implement authentication, role-based authorization and REST/SOAP integrations with external systems.",
      "Deploy to Microsoft Azure and contribute to build, release and CI/CD pipelines.",
      "Diagnose application and database bottlenecks and ship performance fixes.",
    ],
    stack: ["C#", "ASP.NET Core", "EF Core", "SQL Server", "PostgreSQL", "MongoDB", "Azure"],
  },
  {
    company: "ibex Global",
    role: "Software Engineer",
    period: "Jul 2023 — Feb 2025",
    summary:
      "Built and maintained business applications for global clients across the full stack — ASP.NET Core Web APIs on the back end, React and TypeScript on the front end.",
    highlights: [
      "Helped consolidate four separate application modules into one database-driven application, simplifying maintenance and releases.",
      "Introduced Redis caching for frequently accessed data, cutting database load by roughly 40% in the affected workflows.",
      "Implemented JWT and OAuth 2.0 authentication with role-based authorization for pages, APIs and business operations.",
      "Wrote unit and integration tests for critical business logic and investigated production issues end to end.",
    ],
    stack: ["ASP.NET Core", "C#", "React", "TypeScript", "Redis", "SQL Server", "PostgreSQL"],
  },
  {
    company: "K2 Technologies",
    role: ".NET Developer",
    period: "Apr 2022 — Jul 2023",
    summary:
      "Delivered features for established business applications while modernizing legacy components for long-term maintainability.",
    highlights: [
      "Built application features on C#, .NET Framework and ASP.NET MVC without disrupting existing workflows.",
      "Created stored procedures, T-SQL queries and database objects to support new requirements.",
      "Collaborated with remote teams to resolve defects and deliver within project timelines.",
    ],
    stack: ["C#", ".NET Framework", "ASP.NET MVC", "T-SQL", "SQL Server"],
  },
];
