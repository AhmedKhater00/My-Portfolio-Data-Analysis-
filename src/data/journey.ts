import type { JourneyItem } from "./types";

export const journey: JourneyItem[] = [
  {
    period: "2025 — Present",
    role: "BI & Data Analyst",
    organization: "Northstar Labs · Demo role",
    kind: "Professional experience",
    description:
      "Turning operational questions into reliable reporting, reusable models, and clear next steps for cross-functional teams.",
    highlights: [
      "Owned reporting from source review through stakeholder handoff.",
      "Created reusable metric definitions and dashboard patterns.",
      "Partnered with operations and finance on decision-ready analysis.",
    ],
    tools: ["Power BI", "SQL", "Python", "dbt"],
    current: true,
  },
  {
    period: "2024 — 2025",
    role: "Analytics Associate",
    organization: "Harbor & Pine · Demo role",
    kind: "Contract project",
    description:
      "Supported a small retail team with a cleaner sales model, weekly performance views, and a practical inventory review cadence.",
    highlights: [
      "Unified order and product extracts into a consistent reporting layer.",
      "Reduced recurring spreadsheet preparation through repeatable queries.",
    ],
    tools: ["Excel", "SQL Server", "Power BI"],
  },
  {
    period: "2024",
    role: "Data Engineering Foundations",
    organization: "Open Data Fellowship · Demo training",
    kind: "Professional training",
    description:
      "Hands-on work with relational design, transformation patterns, orchestration basics, and data quality practices.",
    highlights: [
      "Practiced idempotent ingestion and model testing.",
      "Built a portfolio ETL pipeline with structured run logs.",
    ],
    tools: ["Python", "PostgreSQL", "Airflow", "Git"],
  },
  {
    period: "2020 — 2024",
    role: "B.Sc. Information Systems",
    organization: "Cairo Institute of Technology · Demo institution",
    kind: "Education",
    description:
      "A foundation in databases, programming, statistics, systems analysis, and communicating technical work.",
    highlights: [
      "Capstone focused on decision support and data visualization.",
      "Contributed to peer learning and student technology events.",
    ],
    tools: ["SQL", "Python", "Statistics", "Systems design"],
  },
];
