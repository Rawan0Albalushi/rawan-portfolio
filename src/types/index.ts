export type Locale = "en" | "ar";

export type LocalizedString = Record<Locale, string>;

export type SocialLink = {
  id: string;
  label: LocalizedString;
  href: string;
  placeholder?: boolean;
};

export type ExperienceItem = {
  id: string;
  company: LocalizedString;
  role: LocalizedString;
  period: LocalizedString;
  location?: LocalizedString;
  description: LocalizedString;
  highlights: LocalizedString[];
  technologies?: string[];
  placeholder?: boolean;
};

export type SkillCategory = {
  id: string;
  title: LocalizedString;
  items: LocalizedString[];
};

export type ProjectScopeItem = {
  title: LocalizedString;
  description: LocalizedString;
};

export type Project = {
  slug: string;
  title: LocalizedString;
  subtitle: LocalizedString;
  summary: LocalizedString;
  role: LocalizedString;
  client?: LocalizedString;
  category?: LocalizedString;
  liveUrl?: string;
  video?: string;
  poster?: string;
  videoFit?: "contain" | "cover";
  mediaFrame?: "browser" | "stage";
  technologies: string[];
  scope?: ProjectScopeItem[];
  challenges: LocalizedString[];
  contributions: LocalizedString[];
  outcomes: LocalizedString[];
  featured: boolean;
  caseStudy: boolean;
  year: string;
  placeholder?: boolean;
};

export type Achievement = {
  id: string;
  title: LocalizedString;
  issuer?: LocalizedString;
  year?: string;
  description: LocalizedString;
  placeholder?: boolean;
};

export type NavItem = {
  id: string;
  href: string;
  label: LocalizedString;
};
