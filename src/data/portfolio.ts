// Single source of truth for all portfolio content. Edit text here, not in components.

export const profile = {
  name: "Alex Rivera",
  role: "Web Developer",
  company: "Northstar Labs",
  location: "San Francisco, CA",
  email: "hello@example.com",
  phone: "+1 (555) 010-2040",
  phoneHref: "tel:+15550102040",
  siteDomain: "example.com",
  seoDescription:
    "Alex Rivera is a Web Developer building reliable web apps with C#, .NET, React, Node.js and Azure.",
  intro:
    "A web developer with 5+ years of C#, .NET, React, Node.js and Azure experience.",
  availability: "Available for new opportunities",
  startedYear: 2021,
  avatar: "/avatar-placeholder.png",
  portrait: "/portrait-placeholder.png",
  portraitAlt: "Minimalist developer portrait illustration",
};

export const socials = [
  { name: "GitHub", href: "https://github.com/example" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/example" },
] as const;

export const navItems = [
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

export const stats = [
  { value: 5, suffix: "+", label: "Years experience" },
  { value: 4, suffix: "", label: "Projects" },
  { value: 9, suffix: "", label: "Core technologies" },
];

export const marqueeTech = [
  "C#",
  ".NET",
  "React",
  "Node.js",
  "Azure",
  "PostgreSQL",
  "SQL Server",
  "Elasticsearch",
  "Next.js",
  "TypeScript",
];

export interface SkillGroup {
  label: string;
  title: string;
  blurb: string;
  skills: { name: string; assessed?: boolean }[];
}

export const skillGroups: SkillGroup[] = [
  {
    label: "Back end",
    title: "APIs and services",
    blurb: "Reliable server-side code for business-critical products.",
    skills: [{ name: "C#", assessed: true }, { name: ".NET Framework" }, { name: "Node.js" }],
  },
  {
    label: "Front end",
    title: "Modern web apps",
    blurb: "Fast, accessible interfaces that feel good to use.",
    skills: [
      { name: "React.js", assessed: true },
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "Tailwind CSS" },
    ],
  },
  {
    label: "Cloud & workflow",
    title: "Azure and delivery",
    blurb: "Event-driven systems on Azure, built with AI-assisted workflows.",
    skills: [{ name: "Azure Functions" }, { name: "Azure Service Bus" }, { name: "Vibe Coding" }],
  },
  {
    label: "Data",
    title: "Databases and search",
    blurb: "Schemas, queries and search that stay fast as data grows.",
    skills: [{ name: "Microsoft SQL Server" }, { name: "PostgreSQL" }, { name: "Elasticsearch" }],
  },
];

export type ProjectCategory = "work" | "personal" | "college";

export interface Project {
  id: number;
  title: string;
  period: string;
  description: string;
  github?: string;
  tech: string[];
  category: ProjectCategory;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Retail Analytics Platform",
    period: "2022 – Present · Northstar Labs",
    description:
      "Point-of-sale telemetry and SaaS solution that helps consumer goods teams track retail execution.",
    tech: [
      "C#",
      ".NET Framework",
      "React.js",
      "Node.js",
      "Azure Functions",
      "Azure Service Bus",
      "SQL Server",
      "PostgreSQL",
      "Elasticsearch",
    ],
    category: "work",
  },
  {
    id: 2,
    title: "Portfolio Website",
    period: "Personal project",
    description: "This website, with a 3D glass card, a night-to-day scroll scene and a responsive layout.",
    github: "https://github.com/example/developer-portfolio",
    tech: ["Next.js", "TypeScript", "Three.js", "GSAP", "Tailwind CSS"],
    category: "personal",
  },
  {
    id: 3,
    title: "Campus Management System",
    period: "College project",
    description: "Academic portal project built with ASP.NET and MVC during university coursework.",
    tech: ["ASP.NET", "MVC"],
    category: "college",
  },
  {
    id: 4,
    title: "Banking Ledger System",
    period: "College project",
    description: "Web-based banking workflow project built with ASP.NET and MVC.",
    tech: ["ASP.NET", "MVC"],
    category: "college",
  },
];

export const projectFilters = [
  { key: "all", label: "All" },
  { key: "work", label: "Work" },
  { key: "personal", label: "Personal" },
  { key: "college", label: "College" },
] as const;

export const timeline = [
  {
    year: "Aug 2021 – Present",
    title: "Web Developer",
    company: "Northstar Labs",
    description:
      "Full-time web development with C#, .NET, React, Node.js, SQL Server, PostgreSQL and Azure Functions.",
  },
  {
    year: "2016 – 2020",
    title: "B.S., Computer Science Engineering",
    company: "State University",
    description:
      "Completed .NET coursework alongside the degree, and built a Campus Management System and a Banking Ledger System with ASP.NET and MVC.",
  },
];
