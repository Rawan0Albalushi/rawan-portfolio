import type { LucideIcon } from "lucide-react";
import {
  Atom,
  BadgeCheck,
  BookOpen,
  Boxes,
  Braces,
  Briefcase,
  CalendarRange,
  CircleCheck,
  Clock3,
  CodeXml,
  Database,
  Feather,
  FileCode,
  FileText,
  GitBranch,
  GitFork,
  Globe,
  GraduationCap,
  Languages,
  Layers,
  ListChecks,
  Mail,
  MapPin,
  MessagesSquare,
  MonitorSmartphone,
  MousePointerClick,
  Network,
  Paintbrush,
  PanelsTopLeft,
  PenTool,
  Phone,
  Puzzle,
  Route,
  ScanSearch,
  Send,
  Server,
  ShieldCheck,
  Smartphone,
  SquareCode,
  TabletSmartphone,
  TestTube,
  Trophy,
  UserRoundCheck,
  Users,
  Webhook,
} from "lucide-react";

const labeled: Record<string, LucideIcon> = {
  "Manual Testing": MousePointerClick,
  "Functional Testing": ListChecks,
  "Smoke Testing": TestTube,
  "API Testing": Webhook,
  "User Acceptance Testing (UAT)": UserRoundCheck,
  "Test Planning": FileText,
  "Test Case & Scenario Design": ListChecks,
  "Bug Reporting & Tracking": ScanSearch,
  "Software Validation": ShieldCheck,
  "Requirements Analysis": ScanSearch,
  PHP: FileCode,
  JavaScript: Braces,
  Dart: Feather,
  "Java / C# / C++": CodeXml,
  "SQL · HTML · CSS": CodeXml,
  Laravel: Boxes,
  Flutter: Smartphone,
  React: Atom,
  "Tailwind CSS": Paintbrush,
  "REST APIs": Route,
  MySQL: Database,
  "SQL Server": Server,
  "Git & GitHub": GitBranch,
  Postman: Send,
  "Android Studio": TabletSmartphone,
  "Visual Studio Code": SquareCode,
  "Cursor AI": MousePointerClick,
  Claude: MessagesSquare,
  "Business Analysis": Briefcase,
  "System Analysis": Network,
  "Problem Solving": Puzzle,
  "Analytical Thinking": ScanSearch,
  Communication: MessagesSquare,
  "Time Management": Clock3,
  Leadership: Users,
  "Continuous Learning": BookOpen,
  "Arabic — Native": Languages,
  "English — Professional Working Proficiency": Languages,
  Git: GitBranch,
  GitHub: GitFork,
  Agile: Users,
  "Landing Page": PanelsTopLeft,
  "UI / UX": PenTool,
  "RTL / Arabic": Languages,
  "Responsive Design": MonitorSmartphone,
  "Brand Narrative": BookOpen,
  "Web Product": Globe,
  "Guided Flow": Route,
};

export const focusMarks: LucideIcon[] = [
  ShieldCheck,
  CodeXml,
  Smartphone,
  ScanSearch,
  Webhook,
  Briefcase,
];

export const aboutMarks: LucideIcon[] = [CalendarRange, Layers, ShieldCheck];

export const categoryMarks: Record<string, LucideIcon> = {
  quality: ShieldCheck,
  development: CodeXml,
  tools: Database,
  competencies: ScanSearch,
};

export const experienceMarks: Record<string, LucideIcon> = {
  maksab: Briefcase,
  thawani: ShieldCheck,
};

export const achievementMarks: Record<string, LucideIcon> = {
  degree: GraduationCap,
  "graduation-award": Trophy,
};

export const detailMarks: Record<string, LucideIcon> = {
  challenges: ScanSearch,
  contributions: CircleCheck,
  outcomes: BadgeCheck,
};

export const socialMarks: Record<string, LucideIcon> = {
  email: Mail,
  phone: Phone,
};

export const contactMarks = {
  email: Mail,
  phone: Phone,
  location: MapPin,
} as const;

export function iconFor(label: string): LucideIcon | undefined {
  return labeled[label];
}

export { CircleCheck };
