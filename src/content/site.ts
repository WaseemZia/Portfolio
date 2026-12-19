/**
 * Central profile & site configuration — sourced from the CV.
 * Edit this file to update your name, links, availability and SEO defaults.
 */

/** First month of professional experience — years are computed from this. */
const CAREER_START = new Date("2022-04-01");

function fullYearsSince(date: Date) {
  const ms = Date.now() - date.getTime();
  return Math.max(1, Math.floor(ms / (365.25 * 24 * 60 * 60 * 1000)));
}

const years = fullYearsSince(CAREER_START);

export const site = {
  name: "Muhammad Waseem Zia",
  shortName: "Waseem Zia",
  initials: "WZ",
  title: "Senior Software Engineer",
  tagline: ".NET & Full-Stack",
  location: "Islamabad, Pakistan",
  timezone: "PKT · UTC+5",
  yearsOfExperience: years,
  yearsLabel: `${years}+`,

  /** Production URL — used for canonical links, sitemap and Open Graph. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://waseemzia.dev",

  email: "waseemzia80@gmail.com",
  phone: { display: "+92 303 0898303", href: "tel:+923030898303" },
  links: {
    // TODO: confirm these two URLs point to your live profiles.
    linkedin: "https://www.linkedin.com/in/waseem-zia-229914223",
    github: "https://github.com/WaseemZia",
  },
  resume: {
    href: "/resume/Muhammad-Waseem-Zia-Resume.pdf",
    fileName: "Muhammad-Waseem-Zia-Resume.pdf",
  },
  portrait: "/images/waseem-zia.png",

  availability: {
    open: true,
    label: "Open to new roles & projects",
    detail: "Remote worldwide · Open to relocation",
  },

  education: {
    degree: "B.E. Computer Engineering",
    school: "National University of Sciences & Technology (NUST), Islamabad",
    years: "2017 – 2021",
  },

  summary:
    "Software Engineer with " +
    years +
    "+ years of experience developing and maintaining backend services and business applications using C#, .NET, ASP.NET Core and SQL Server — with a background in RESTful APIs, application design, database optimization, caching and third-party integrations.",

  seo: {
    title: "Muhammad Waseem Zia — Senior Software Engineer (.NET, ASP.NET Core, React)",
    description:
      "Senior Software Engineer building backend services, REST APIs and business applications with C#, .NET, ASP.NET Core, React, TypeScript, SQL Server, PostgreSQL, MongoDB, Redis and Azure. Open to remote roles and client projects.",
    keywords: [
      "Senior Software Engineer",
      ".NET Developer",
      "ASP.NET Core Developer",
      "Backend Engineer",
      "Full-Stack Developer",
      "React Developer",
      "C# Developer",
      "Remote Software Engineer",
      "Software Engineer Pakistan",
    ],
  },
} as const;

export const navItems = [
  { id: "expertise", label: "Expertise" },
  { id: "work", label: "Selected work" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
] as const;
