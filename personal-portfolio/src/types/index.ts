export type ProjectType = {
  imgSrc: string;
  title: string;
  tags: string[];
  projectLink: string;
};

export type ExperienceType = {
  year: string;
  title: string;
  institute: string;
  desc: string;
};

export type ToolsType = {
  imgSrc: string;
  label: string;
  category: 'Languages' | 'Frameworks' | 'Developer Tools';
};

export type LinksType = {
  label: string;
  link: string;
  icon: React.ElementType;
};

export type ContactFormValues = {
  name: string;
  email: string;
  phone: string;
  message: string;
};
