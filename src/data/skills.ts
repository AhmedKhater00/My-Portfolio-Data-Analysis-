import type { SkillGroup, ToolItem } from "./types";

/** Percentages are editable portfolio demo labels, not objectively assessed scores. */
export const skillGroups: SkillGroup[] = [
  {
    id: "analysis",
    title: "Data Analysis & Visualization",
    description: "From question framing to an honest visual story.",
    icon: "ChartNoAxesCombined",
    skills: [
      { name: "Python / Pandas", level: "Confident", proficiency: 82 },
      { name: "Exploratory analysis", level: "Advanced", proficiency: 88 },
      { name: "Tableau", level: "Working", proficiency: 68 },
      { name: "Data storytelling", level: "Advanced", proficiency: 86 },
    ],
  },
  {
    id: "bi",
    title: "Business Intelligence",
    description:
      "Models and reporting that support decisions, not just screenshots.",
    icon: "PanelsTopLeft",
    skills: [
      { name: "Power BI", level: "Advanced", proficiency: 90 },
      { name: "DAX", level: "Confident", proficiency: 78 },
      { name: "KPI design", level: "Advanced", proficiency: 84 },
      { name: "Semantic models", level: "Confident", proficiency: 78 },
    ],
  },
  {
    id: "engineering",
    title: "Data Engineering",
    description:
      "Repeatable movement, transformation, and quality at each step.",
    icon: "Workflow",
    skills: [
      { name: "ETL / ELT", level: "Confident", proficiency: 78 },
      { name: "dbt fundamentals", level: "Working", proficiency: 64 },
      { name: "Airflow", level: "Working", proficiency: 64 },
      { name: "Data quality", level: "Confident", proficiency: 80 },
    ],
  },
  {
    id: "databases",
    title: "Databases & SQL",
    description:
      "Thoughtful schemas, reliable queries, and well-defined measures.",
    icon: "Database",
    skills: [
      { name: "SQL", level: "Advanced", proficiency: 86 },
      { name: "PostgreSQL", level: "Confident", proficiency: 78 },
      { name: "SQL Server", level: "Confident", proficiency: 78 },
      { name: "Dimensional modeling", level: "Working", proficiency: 66 },
    ],
  },
  {
    id: "languages",
    title: "Programming Languages",
    description: "Practical code for analysis, automation, and integration.",
    icon: "Code2",
    skills: [
      { name: "Python", level: "Advanced", proficiency: 88 },
      { name: "SQL", level: "Advanced", proficiency: 86 },
      { name: "TypeScript", level: "Working", proficiency: 62 },
      { name: "Bash", level: "Working", proficiency: 60 },
    ],
  },
  {
    id: "tools",
    title: "Tools & Technologies",
    description: "A toolkit chosen to make data workflows easy to maintain.",
    icon: "Boxes",
    skills: [
      { name: "Git / GitHub", level: "Confident", proficiency: 80 },
      { name: "Docker", level: "Working", proficiency: 64 },
      { name: "Azure basics", level: "Working", proficiency: 60 },
      { name: "Jupyter", level: "Advanced", proficiency: 88 },
    ],
  },
  {
    id: "professional",
    title: "Professional Skills",
    description: "Collaboration and clarity are part of the technical craft.",
    icon: "MessagesSquare",
    skills: [
      { name: "Problem framing", level: "Advanced", proficiency: 86 },
      {
        name: "Stakeholder communication",
        level: "Confident",
        proficiency: 80,
      },
      { name: "Documentation", level: "Confident", proficiency: 78 },
      { name: "Continuous learning", level: "Advanced", proficiency: 88 },
    ],
  },
];

export const toolItems: ToolItem[] = [
  {
    id: "python",
    name: "Python",
    description: "Data analysis & automation",
    icon: "Python",
  },
  {
    id: "power-bi",
    name: "Power BI",
    description: "Business intelligence & dashboards",
    icon: "PowerBI",
  },
  {
    id: "sql-server",
    name: "SQL Server",
    description: "Database management",
    icon: "SqlServer",
  },
  {
    id: "tableau",
    name: "Tableau",
    description: "Visual analytics",
    icon: "Tableau",
  },
  {
    id: "jupyter",
    name: "Jupyter",
    description: "Interactive data analysis",
    icon: "Jupyter",
  },
  { id: "git", name: "Git", description: "Version control", icon: "Git" },
  { id: "github", name: "GitHub", description: "Code hosting", icon: "GitHub" },
  {
    id: "docker",
    name: "Docker",
    description: "Repeatable data workflows",
    icon: "Docker",
  },
  {
    id: "airflow",
    name: "Airflow",
    description: "Workflow orchestration",
    icon: "Airflow",
  },
];
