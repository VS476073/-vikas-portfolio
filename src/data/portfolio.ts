// Single source of truth for all portfolio content. Edit text here, not in components.

export const profile = {
  name: "Vikas Saini",
  role: "Web Developer",
  company: "Spraxa Solutions",
  location: "Ghaziabad, Uttar Pradesh, India",
  email: "vs476073@gmail.com",
  phone: "+91 9105078188",
  phoneHref: "tel:+919105078188",
  intro:
    "A web developer at Spraxa Solutions with 5+ years of C#, .NET, React, Node.js and Azure experience.",
  availability: "Available for new opportunities",
  startedYear: 2021,
};

export const socials = [
  { name: "GitHub", href: "https://github.com/VS476073" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/vikas-saini-918598175" },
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
    title: "CoolR Group",
    period: "Aug 2022 – Present · Spraxa Solutions",
    description:
      "Point-of-sale camera and SaaS solution that helps consumer goods companies with sales execution.",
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
    github: "https://github.com/VS476073/-vikas-portfolio",
    tech: ["Next.js", "TypeScript", "Three.js", "GSAP", "Tailwind CSS"],
    category: "personal",
  },
  {
    id: 3,
    title: "College Management System",
    period: "College project",
    description: "Built during my B.Tech, alongside .NET training at Ducat, Ghaziabad.",
    tech: ["ASP.NET", "MVC"],
    category: "college",
  },
  {
    id: 4,
    title: "Bank Management System",
    period: "College project",
    description: "Built during my B.Tech, alongside .NET training at Ducat, Ghaziabad.",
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
    company: "Spraxa Solutions Pvt Ltd",
    description:
      "Full-time web development with C#, .NET, React, Node.js, SQL Server, PostgreSQL and Azure Functions. Working on the CoolR Group project since August 2022.",
  },
  {
    year: "2016 – 2020",
    title: "B.Tech, Computer Science Engineering",
    company: "Dr. A.P.J. Abdul Kalam Technical University",
    description:
      "Completed .NET training at Ducat, Ghaziabad alongside the degree, and built a College Management System and a Bank Management System with ASP.NET and MVC.",
  },
];
