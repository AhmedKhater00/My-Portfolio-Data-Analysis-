export type ProjectCategory =
  | "BI & Dashboards"
  | "Data Engineering"
  | "Analytics & AI"
  | "Databases";
export type PreviewKind = "bars" | "line" | "flow" | "donut" | "grid";

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  stack: string[];
  metrics: ProjectMetric[];
  outcomes: string[];
  year: string;
  featured: boolean;
  preview: PreviewKind;
  githubQuery: string;
}

export interface JourneyItem {
  period: string;
  role: string;
  organization: string;
  kind: string;
  description: string;
  highlights: string[];
  tools: string[];
  current?: boolean;
}

export interface SkillItem {
  name: string;
  level: string;
  proficiency: number;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  icon: string;
  skills: SkillItem[];
}

export interface ToolItem {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface EducationItem {
  period: string;
  institution: string;
  degree: string;
  detail: string;
}

export interface CertificateItem {
  name: string;
  issuer: string;
  year: string;
  color: string;
  credential: string;
}
