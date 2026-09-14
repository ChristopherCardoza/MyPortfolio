/**
 * Types
 */
import type {
  ExperienceType,
  LinksType,
  ProjectType,
  ToolsType,
} from "@/types";

/**
 * Assets
 */
import {
  Briefcase,
  FileText,
  Github,
  Home,
  Linkedin,
  Mail,
  User,
} from "lucide-react";

const navLinks: LinksType[] = [
  { label: "Home", link: "#hero", icon: Home },
  {
    label: "Projects",
    link: "#projects",
    icon: Briefcase,
  },
  { label: "About", link: "#about", icon: User },
  { label: "Resume", link: "#resume", icon: FileText },
  { label: "Contact", link: "#contact", icon: Mail },
];

const socialLinks: LinksType[] = [
  {
    icon: Linkedin,
    label: "LinkedIn",
    link: "https://www.linkedin.com/in/christopher-cardoza-0435062a2/",
  },
  {
    icon: Github,
    label: "GitHub",
    link: "https://github.com/ChristopherCardoza",
  },
];

const projectsData: ProjectType[] = [
  {
    imgSrc: `${import.meta.env.BASE_URL}images/projects/world-cup-predictor.jpg`,
    title: "World Cup Predictor",
    tags: ["Python", "scikit-learn", "FastAPI", "ASP.NET Core", "SQLite"],
    projectLink:
      "https://github.com/ChristopherCardoza/worldcup-2026-predictor",
  },
  {
    imgSrc: `${import.meta.env.BASE_URL}images/projects/autodidact.jpg`,
    title: "Autodidact",
    tags: ["Next.js", "React", "TypeScript", "Prisma", "Supabase", "Groq"],
    projectLink: "https://github.com/ChristopherCardoza/Autodidact",
  },
  {
    imgSrc: `${import.meta.env.BASE_URL}images/projects/gamevault.jpg`,
    title: "GameVault",
    tags: ["React", "TypeScript", "Node.js", "PostgreSQL", "Jest"],
    projectLink:
      "https://github.com/ChristopherCardoza/GameVault_Web2_FinalProject",
  },
  {
    imgSrc: `${import.meta.env.BASE_URL}images/projects/clash-royalemon.jpg`,
    title: "Clash RoyaléMon",
    tags: ["C#", "WPF", ".NET 9"],
    projectLink:
      "https://github.com/ChristopherCardoza/Programming3_Final-Project",
  },
  {
    imgSrc: `${import.meta.env.BASE_URL}images/projects/aquarium-manager.jpg`,
    title: "Aquarium Manager",
    tags: ["HTML", "CSS", "JavaScript", "jQuery", "Express", "SQL Server"],
    projectLink:
      "https://github.com/ChristopherCardoza/Web-1-AquariumManager-Final-Project-2025",
  },
];

const education: ExperienceType[] = [
  {
    year: "Aug. 2024 – May 2027",
    title: "Technical DEC in Computer Science",
    institute: "John Abbott College, Sainte-Anne-de-Bellevue",
    desc: "",
  },
];

const experience: ExperienceType[] = [
  {
    year: "November 2025 – Present",
    title: "AI Data Annotation Generalist",
    institute: "Outlier, Remote",
    desc: "Evaluate and annotate AI-generated prompts and responses according to detailed quality, accuracy, and relevance criteria.",
  },
  {
    year: "July 2023 – August 2025",
    title: "Crew Member",
    institute: "McDonald's, Lasalle, QC",
    desc: "Provided customer service, prepared food and beverages, and processed orders efficiently in a fast-paced environment.",
  },
];

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

const tools: ToolsType[] = [
  // Languages
  {
    label: "C#",
    imgSrc: `${DEVICON}/csharp/csharp-original.svg`,
    category: "Languages",
  },
  {
    label: "JavaScript",
    imgSrc: `${import.meta.env.BASE_URL}images/tools/javascript.svg`,
    category: "Languages",
  },
  {
    label: "TypeScript",
    imgSrc: `${DEVICON}/typescript/typescript-original.svg`,
    category: "Languages",
  },
  {
    label: "Python",
    imgSrc: `${DEVICON}/python/python-original.svg`,
    category: "Languages",
  },
  {
    label: "SQL",
    imgSrc: `${DEVICON}/azuresqldatabase/azuresqldatabase-original.svg`,
    category: "Languages",
  },
  {
    label: "HTML/CSS",
    imgSrc: `${DEVICON}/html5/html5-original.svg`,
    category: "Languages",
  },
  {
    label: "Bash",
    imgSrc: `${DEVICON}/bash/bash-original.svg`,
    category: "Languages",
  },
  // Frameworks
  {
    label: "React",
    imgSrc: `${import.meta.env.BASE_URL}images/tools/react.svg`,
    category: "Frameworks",
  },
  {
    label: "Node.js",
    imgSrc: `${import.meta.env.BASE_URL}images/tools/nodejs.svg`,
    category: "Frameworks",
  },
  {
    label: "Next.js",
    imgSrc: `${DEVICON}/nextjs/nextjs-original.svg`,
    category: "Frameworks",
  },
  {
    label: "Jest",
    imgSrc: `${DEVICON}/jest/jest-plain.svg`,
    category: "Frameworks",
  },
  {
    label: "ASP.NET Core",
    imgSrc: `${DEVICON}/dotnetcore/dotnetcore-original.svg`,
    category: "Frameworks",
  },
  {
    label: "Prisma",
    imgSrc: `${DEVICON}/prisma/prisma-original.svg`,
    category: "Frameworks",
  },
  {
    label: "FastAPI",
    imgSrc: `${DEVICON}/fastapi/fastapi-original.svg`,
    category: "Frameworks",
  },
  // Developer Tools
  {
    label: "Git",
    imgSrc: `${DEVICON}/git/git-original.svg`,
    category: "Developer Tools",
  },
  {
    label: "Docker",
    imgSrc: `${DEVICON}/docker/docker-original.svg`,
    category: "Developer Tools",
  },
  {
    label: "Jira",
    imgSrc: `${DEVICON}/jira/jira-original.svg`,
    category: "Developer Tools",
  },
  {
    label: "VS Code",
    imgSrc: `${DEVICON}/vscode/vscode-original.svg`,
    category: "Developer Tools",
  },
  {
    label: "Visual Studio",
    imgSrc: `${DEVICON}/visualstudio/visualstudio-plain.svg`,
    category: "Developer Tools",
  },
  {
    label: "PyCharm",
    imgSrc: `${DEVICON}/pycharm/pycharm-original.svg`,
    category: "Developer Tools",
  },
];

const toolCategories = ["Languages", "Frameworks", "Developer Tools"] as const;

export {
  socialLinks,
  projectsData,
  education,
  experience,
  tools,
  toolCategories,
  navLinks,
};
