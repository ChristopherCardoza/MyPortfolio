/**
 * Portfolio content.
 *
 * Edit this file to change the hero, projects, experience, education,
 * skills, pets, and links. Image and CV paths are relative to `public/`.
 * The accent colour lives in `src/index.css` as `--blue`.
 */

import { basePath } from "@/base-path";

export type Project = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
  tags: string[];
};

export type Job = {
  mark: string;
  badge: string;
  when: string;
  title: string;
  org: string;
  description: string;
  /** Public-folder path. Replaces the text monogram when set. */
  logo?: string;
};

export type School = {
  when: string;
  title: string;
  where: string;
  badge: string;
  /** Dashed “still ahead” card. */
  planned?: boolean;
  logo?: string;
};

export type Skill = {
  name: string;
  icon: string;
};

export type SkillGroup = {
  title: string;
  items: Skill[];
};

export type Pet = {
  species: string;
  action: string;
  image: string;
  imageAlt: string;
  logo: string;
  /** Center of the logo chip, as percentages of the square illustration. */
  logoAt: { x: string; y: string };
};

export type FloatingLogo = {
  name: string;
  file: string;
  x: string;
  y: string;
  size: number;
  rotate: number;
  depth: number;
  duration: number;
  delay: number;
  back?: boolean;
  hideOnMobile?: boolean;
  /** Nudge a logo on small screens so it stays off the hero buttons. */
  mobile?: { x: string; y: string };
  /** File extension in `public/logos`. Defaults to svg. */
  ext?: "svg" | "png";
};

/** Prefix a public-folder path with the GitHub Pages base (`/MyPortfolio/`). */
export function publicUrl(path: string): string {
  return `${basePath}/${path.replace(/^\//, "")}`;
}

export const profile = {
  name: "Chris Cardoza",
  mark: "CC",
  email: "cardozachristopher1@gmail.com",
  location: "Montreal, QC",
  cv: "Christopher_Cardoza_Resume.pdf",
  linkedin: "https://www.linkedin.com/in/christopher-cardoza-0435062a2/",
  github: "https://github.com/ChristopherCardoza",
  photo: "images/chris-cutout.png",
  photoAlt: "Chris Cardoza, smiling, wearing a cap and a grey hoodie",
};

export const nav = [
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "CV & Contact", href: "#contact" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
];

export const hero = {
  availability: "Open to Summer 2027 internships",
  firstName: "Chris",
  lastName: "Cardoza",
  summary: "Full-stack developer & CS student in Montreal.",
  primaryCta: "View my projects",
  primaryHref: "#projects",
};

export const heroTags = [
  {
    id: "tagL",
    side: "l" as const,
    kicker: "Studying",
    lines: ["CS @ John Abbott College", "DEC · May 2027"],
    logo: "images/john-abbott.png",
  },
  {
    id: "tagR",
    side: "r" as const,
    kicker: "Next",
    lines: ["Syndicate Vision", "Winter 2027"],
    logo: "images/syndicate-vision.png",
  },
];

/**
 * Idle positions for the hero logos. `depth` is scroll parallax
 * (negative moves up). `back` blurs a logo into the far layer.
 * Mirrors the approved prototype.
 */
export const floatingLogos: FloatingLogo[] = [
  { name: "C#", file: "csharp", x: "9%", y: "20%", size: 88, rotate: -8, depth: -0.4, duration: 7.5, delay: 0 },
  { name: ".NET", file: "dotnetcore", x: "22%", y: "60%", size: 76, rotate: 6, depth: -0.65, duration: 8.5, delay: -2, mobile: { x: "3%", y: "68%" } },
  { name: "React", file: "react", x: "78%", y: "17%", size: 92, rotate: 7, depth: -0.45, duration: 7, delay: -1 },
  { name: "Next.js", file: "nextjs", x: "86%", y: "55%", size: 78, rotate: -6, depth: -0.75, duration: 9, delay: -3, mobile: { x: "78%", y: "80%" } },
  { name: "TypeScript", file: "typescript", x: "4%", y: "46%", size: 66, rotate: -10, depth: -0.3, duration: 8, delay: -4, hideOnMobile: true },
  { name: "SQL Server", file: "sql", x: "30%", y: "13%", size: 64, rotate: 9, depth: -0.55, duration: 6.5, delay: -1.5 },
  { name: "PostgreSQL", file: "postgresql", x: "70%", y: "72%", size: 70, rotate: -5, depth: -0.85, duration: 9.5, delay: -2.5 },
  { name: "Python", file: "python", x: "90%", y: "30%", size: 62, rotate: 8, depth: -0.25, duration: 7.8, delay: -5, back: true, hideOnMobile: true },
  { name: "Node.js", file: "nodejs", x: "16%", y: "78%", size: 62, rotate: -7, depth: -0.95, duration: 8.8, delay: -1, back: true },
  { name: "Docker", file: "docker", x: "64%", y: "10%", size: 64, rotate: 5, depth: -0.35, duration: 7.2, delay: -3.5, back: true },
  { name: "Git", file: "git", x: "94%", y: "76%", size: 58, rotate: -9, depth: -1.1, duration: 9.2, delay: -6, back: true, hideOnMobile: true },
  { name: "Prisma", file: "prisma", x: "8%", y: "68%", size: 56, rotate: 6, depth: -0.5, duration: 8.2, delay: -2.2, back: true, hideOnMobile: true },
  { name: "VS Code", file: "vscode", x: "76%", y: "40%", size: 58, rotate: -4, depth: -0.6, duration: 7.6, delay: -4.5, back: true, hideOnMobile: true },
  { name: "JavaScript", file: "javascript", x: "38%", y: "82%", size: 58, rotate: 7, depth: -1, duration: 8.4, delay: -3, back: true, hideOnMobile: true },
  { name: "GitHub", file: "github", x: "52%", y: "6%", size: 54, rotate: -6, depth: -0.2, duration: 9, delay: -5, back: true, hideOnMobile: true },
  { name: "Cursor", file: "cursor", x: "18%", y: "34%", size: 74, rotate: -6, depth: -0.5, duration: 8.1, delay: -1.2 },
  { name: "Grok Bot", file: "grok", ext: "png", x: "90%", y: "42%", size: 74, rotate: 7, depth: -0.42, duration: 7.6, delay: -2.6 },
];

export const projectsSection = {
  kicker: "Selected work",
  title: "Projects",
  lead: "Full-stack builds across C#/.NET, React/Next.js and SQL. Each card links to the source on GitHub.",
};

export const projects: Project[] = [
  {
    title: "World Cup Predictor",
    description:
      "ML match-outcome model (61.6% precision) served through FastAPI and fed into a .NET Web API that simulates the full 48-team tournament.",
    image: "images/projects/world-cup-predictor.jpg",
    imageAlt: "World Cup Predictor — FIFA World Cup artwork with the trophy",
    href: "https://github.com/ChristopherCardoza/worldcup-2026-predictor",
    tags: ["Python", "scikit-learn", "FastAPI", "ASP.NET Core", "SQLite"],
  },
  {
    title: "Autodidact",
    description:
      "Adaptive AI coding mentor with GitHub OAuth and in-browser editor. Shipped in 24 hours by a 4-person hackathon team.",
    image: "images/projects/autodidact.jpg",
    imageAlt: "Autodidact — pixel sign-in screen with a GitHub button",
    href: "https://github.com/ChristopherCardoza/Autodidact",
    tags: ["Next.js", "React", "TypeScript", "Prisma", "Supabase", "Groq"],
  },
  {
    title: "GameVault",
    description:
      "Video-game store with catalog, cart, checkout and reviews; sessions and role-based admin built from scratch.",
    image: "images/projects/gamevault.jpg",
    imageAlt: "GameVault logo",
    href: "https://github.com/ChristopherCardoza/GameVault_Web2_FinalProject",
    tags: ["React", "TypeScript", "Node.js", "PostgreSQL", "Jest"],
  },
  {
    title: "Clash RoyaléMon",
    description: "Desktop card-battler game built as a Programming III final project.",
    image: "images/projects/clash-royalemon.jpg",
    imageAlt: "Clash RoyaléMon battle window with Sparky and Electro Wizard",
    href: "https://github.com/ChristopherCardoza/Programming3_Final-Project",
    tags: ["C#", "WPF", ".NET 9"],
  },
  {
    title: "Aquarium Manager",
    description:
      "Web 1 final project: aquarium management app with an Express API and SQL Server.",
    image: "images/projects/aquarium-manager.jpg",
    imageAlt: "Aquarium Manager dashboard with a tank card",
    href: "https://github.com/ChristopherCardoza/Web-1-AquariumManager-Final-Project-2025",
    tags: ["HTML", "CSS", "JavaScript", "jQuery", "Express", "SQL Server"],
  },
];

export const experienceSection = {
  kicker: "Work experience",
  title: "What’s next.",
  lead: "An incoming internship at Syndicate Vision in Winter 2027.",
};

export const experience: Job[] = [
  {
    mark: "SV",
    logo: "images/syndicate-vision.png",
    badge: "Incoming",
    when: "WINTER 2027",
    title: "Incoming Internship",
    org: "Syndicate Vision",
    description: "Role description coming soon.",
  },
];

export const contactSection = {
  kicker: "CV & Contact",
  title: "Let’s build something together.",
  lead: "I’m looking for a Summer 2027 software development internship. Grab my CV or say hi.",
};

export const devpost = {
  title: "Check out my Devpost",
  href: "https://devpost.com/ChristopherCardoza?ref_content=user-portfolio&ref_feature=portfolio&ref_medium=global-nav",
  project: {
    title: "HeyJenna",
    ribbon: "HackDécouverte Winner",
    description:
      "Turns a real floor plan and a moodboard into a furnished 3D room, then finds IKEA pieces that fit the space, the look, and a student budget. 1st place at HackDécouverte II.",
    image: "images/projects/hey-jenna.jpg",
    imageAlt: "HeyJenna landing page — every room starts as a feeling",
    href: "https://devpost.com/software/hey-jenna",
    tags: ["React", "TypeScript", "NestJS", "Three.js", "Python"],
  },
};

export const educationSection = {
  kicker: "Education & Experience",
  title: "Where I’m headed.",
  lead: "A technical DEC in Computer Science at John Abbott, then a winter internship at Syndicate Vision.",
};

export const education: School[] = [
  {
    when: "AUG 2024 — MAY 2027",
    title: "Technical DEC in Computer Science",
    where: "John Abbott College · Sainte-Anne-de-Bellevue, QC",
    badge: "In progress",
    logo: "images/john-abbott.png",
  },
  {
    when: "NEXT · WINTER 2027",
    title: "Syndicate Vision",
    where: "Winter internship · Montreal, QC",
    badge: "Next",
    planned: true,
    logo: "images/syndicate-vision.png",
  },
];

export const skillsSection = {
  kicker: "Toolbox",
  title: "Languages, frameworks & tools",
  lead: "What I reach for day to day, and what I’m still growing into.",
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    items: [
      { name: "C#", icon: "logos/csharp.svg" },
      { name: "JavaScript", icon: "logos/javascript.svg" },
      { name: "TypeScript", icon: "logos/typescript.svg" },
      { name: "Python", icon: "logos/python.svg" },
      { name: "Kotlin", icon: "logos/kotlin.svg" },
      { name: "SQL", icon: "logos/sql.svg" },
      { name: "HTML/CSS", icon: "logos/html5.svg" },
      { name: "Bash", icon: "logos/bash.svg" },
    ],
  },
  {
    title: "Frameworks",
    items: [
      { name: "React", icon: "logos/react.svg" },
      { name: "Next.js", icon: "logos/nextjs.svg" },
      { name: "ASP.NET Core", icon: "logos/dotnetcore.svg" },
      { name: "Node.js", icon: "logos/nodejs.svg" },
      { name: "Prisma", icon: "logos/prisma.svg" },
      { name: "FastAPI", icon: "logos/fastapi.svg" },
      { name: "Jest", icon: "logos/jest.svg" },
    ],
  },
  {
    title: "Developer tools",
    items: [
      { name: "Git", icon: "logos/git.svg" },
      { name: "Docker", icon: "logos/docker.svg" },
      { name: "Jira", icon: "logos/jira.svg" },
      { name: "VS Code", icon: "logos/vscode.svg" },
      { name: "Visual Studio", icon: "logos/visualstudio.svg" },
      { name: "PyCharm", icon: "logos/pycharm.svg" },
      { name: "Cursor", icon: "logos/cursor.svg" },
      { name: "ClickUp", icon: "logos/clickup.svg" },
      { name: "Android Studio", icon: "logos/androidstudio.svg" },
    ],
  },
];

export const petsSection = {
  kicker: "At home",
  title: "Meet the pets.",
  lead: "Five housemates, each one paired with a logo from the toolbox.",
};

export const pets: Pet[] = [
  {
    species: "Crested gecko",
    action: "Licking React",
    image: "images/pets/gecko.png",
    imageAlt: "Illustrated crested gecko with its tongue out",
    logo: "logos/react.svg",
    logoAt: { x: "79%", y: "32.5%" },
  },
  {
    species: "Yellow budgie",
    action: "Holding TypeScript",
    image: "images/pets/yellow-budgie.png",
    imageAlt: "Illustrated yellow budgie with one foot raised",
    logo: "logos/typescript.svg",
    logoAt: { x: "50.5%", y: "40%" },
  },
  {
    species: "Blue budgie",
    action: "Holding JavaScript",
    image: "images/pets/blue-budgie.png",
    imageAlt: "Illustrated pale blue budgie with one foot raised",
    logo: "logos/javascript.svg",
    logoAt: { x: "44%", y: "42.5%" },
  },
  {
    species: "Amano shrimp",
    action: "Cleaning C#",
    image: "images/pets/shrimp.png",
    imageAlt: "Illustrated spotted Amano shrimp",
    logo: "logos/csharp.svg",
    logoAt: { x: "37%", y: "63%" },
  },
  {
    species: "Nerite snail",
    action: "Chasing FastAPI",
    image: "images/pets/snail.png",
    imageAlt: "Illustrated orange nerite snail with black spots",
    logo: "logos/fastapi.svg",
    logoAt: { x: "83%", y: "49%" },
  },
];
