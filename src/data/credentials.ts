import type { CertificateItem, EducationItem } from "./types";

export const education: EducationItem[] = [
  {
    period: "2020 — 2024",
    institution: "Cairo Institute of Technology · Demo",
    degree: "B.Sc. Information Systems",
    detail:
      "Focus on databases, statistics, systems analysis, and applied programming.",
  },
  {
    period: "2024",
    institution: "Open Data Fellowship · Demo",
    degree: "Data Engineering Foundations",
    detail:
      "Project-based training in SQL, Python, transformation, and data quality.",
  },
];

export const certificates: CertificateItem[] = [
  {
    name: "Power BI Data Modeling",
    issuer: "Microsoft Learn · Demo credential",
    year: "2025",
    color: "teal",
    credential: "CERT-DEMO-001",
  },
  {
    name: "SQL for Analytics",
    issuer: "DataCamp · Demo credential",
    year: "2025",
    color: "violet",
    credential: "CERT-DEMO-002",
  },
  {
    name: "Python Data Analysis",
    issuer: "Open Skills Academy · Demo",
    year: "2024",
    color: "blue",
    credential: "CERT-DEMO-003",
  },
  {
    name: "Data Pipelines & Quality",
    issuer: "Northstar Learning · Demo",
    year: "2024",
    color: "amber",
    credential: "CERT-DEMO-004",
  },
];
