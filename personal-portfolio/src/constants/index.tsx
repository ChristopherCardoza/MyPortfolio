/**
 * Types
 */
import type {
  ExperienceType,
  LinksType,
  ProjectType,
  ToolsType,
} from '@/types';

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
} from 'lucide-react';

const navLinks: LinksType[] = [
  { label: 'Home', link: '#hero', icon: Home },
  {
    label: 'Projects',
    link: '#projects',
    icon: Briefcase,
  },
  { label: 'About', link: '#about', icon: User },
  { label: 'Resume', link: '#resume', icon: FileText },
  { label: 'Contact', link: '#contact', icon: Mail },
];

const socialLinks: LinksType[] = [
  {
    icon: Linkedin,
    label: 'LinkedIn',
    link: 'https://www.linkedin.com/in/christopher-cardoza-0435062a2/',
  },
  {
    icon: Github,
    label: 'GitHub',
    link: 'https://github.com/ChristopherCardoza',
  },
];

const projectsData: ProjectType[] = [
  {
    imgSrc: '/images/project-ph-1.jpeg',
    title: 'Full stack music app',
    tags: ['API', 'Development'],
    projectLink: 'https://musify-5al0.onrender.com/',
  },
  {
    imgSrc: '/images/project-ph-2.jpeg',
    title: 'Full stack music app',
    tags: ['API', 'Development'],
    projectLink: 'https://musify-5al0.onrender.com/',
  },
  {
    imgSrc: '/images/project-ph-3.jpeg',
    title: 'Full stack music app',
    tags: ['API', 'Development'],
    projectLink: 'https://musify-5al0.onrender.com/',
  },
  {
    imgSrc: '/images/project-ph-4.jpeg',
    title: 'Full stack music app',
    tags: ['API', 'Development'],
    projectLink: 'https://musify-5al0.onrender.com/',
  },
];

const education: ExperienceType[] = [
  {
    year: 'Aug. 2024 – May 2027',
    title: 'Technical DEC in Computer Science',
    institute: 'John Abbott College, Sainte-Anne-de-Bellevue',
    desc: '',
  },
];

const experience: ExperienceType[] = [
  {
    year: 'November 2025 – Present',
    title: 'AI Data Annotation Generalist',
    institute: 'Outlier, Remote',
    desc: 'Evaluate and annotate AI-generated prompts and responses according to detailed quality, accuracy, and relevance criteria.',
  },
  {
    year: 'July 2023 – August 2025',
    title: 'Crew Member',
    institute: "McDonald's, Lasalle, QC",
    desc: 'Provided customer service, prepared food and beverages, and processed orders efficiently in a fast-paced environment.',
  },
];

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';

const tools: ToolsType[] = [
  // Languages
  {
    label: 'C#',
    imgSrc: `${DEVICON}/csharp/csharp-original.svg`,
    category: 'Languages',
  },
  {
    label: 'JavaScript',
    imgSrc: '/images/tools/javascript.svg',
    category: 'Languages',
  },
  {
    label: 'TypeScript',
    imgSrc: `${DEVICON}/typescript/typescript-original.svg`,
    category: 'Languages',
  },
  {
    label: 'Python',
    imgSrc: `${DEVICON}/python/python-original.svg`,
    category: 'Languages',
  },
  {
    label: 'SQL',
    imgSrc: `${DEVICON}/azuresqldatabase/azuresqldatabase-original.svg`,
    category: 'Languages',
  },
  {
    label: 'HTML/CSS',
    imgSrc: `${DEVICON}/html5/html5-original.svg`,
    category: 'Languages',
  },
  {
    label: 'Bash',
    imgSrc: `${DEVICON}/bash/bash-original.svg`,
    category: 'Languages',
  },
  // Frameworks
  {
    label: 'React',
    imgSrc: '/images/tools/react.svg',
    category: 'Frameworks',
  },
  {
    label: 'Node.js',
    imgSrc: '/images/tools/nodejs.svg',
    category: 'Frameworks',
  },
  {
    label: 'Next.js',
    imgSrc: `${DEVICON}/nextjs/nextjs-original.svg`,
    category: 'Frameworks',
  },
  {
    label: 'Jest',
    imgSrc: `${DEVICON}/jest/jest-plain.svg`,
    category: 'Frameworks',
  },
  {
    label: 'ASP.NET Core',
    imgSrc: `${DEVICON}/dotnetcore/dotnetcore-original.svg`,
    category: 'Frameworks',
  },
  {
    label: 'Prisma',
    imgSrc: `${DEVICON}/prisma/prisma-original.svg`,
    category: 'Frameworks',
  },
  {
    label: 'FastAPI',
    imgSrc: `${DEVICON}/fastapi/fastapi-original.svg`,
    category: 'Frameworks',
  },
  // Developer Tools
  {
    label: 'Git',
    imgSrc: `${DEVICON}/git/git-original.svg`,
    category: 'Developer Tools',
  },
  {
    label: 'Docker',
    imgSrc: `${DEVICON}/docker/docker-original.svg`,
    category: 'Developer Tools',
  },
  {
    label: 'Jira',
    imgSrc: `${DEVICON}/jira/jira-original.svg`,
    category: 'Developer Tools',
  },
  {
    label: 'VS Code',
    imgSrc: `${DEVICON}/vscode/vscode-original.svg`,
    category: 'Developer Tools',
  },
  {
    label: 'Visual Studio',
    imgSrc: `${DEVICON}/visualstudio/visualstudio-plain.svg`,
    category: 'Developer Tools',
  },
  {
    label: 'PyCharm',
    imgSrc: `${DEVICON}/pycharm/pycharm-original.svg`,
    category: 'Developer Tools',
  },
];

const toolCategories = [
  'Languages',
  'Frameworks',
  'Developer Tools',
] as const;

export {
  socialLinks,
  projectsData,
  education,
  experience,
  tools,
  toolCategories,
  navLinks,
};
