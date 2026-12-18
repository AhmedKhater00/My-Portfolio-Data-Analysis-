import type { JourneyItem } from "./types";

export const journey: JourneyItem[] = [
  {
    period: "2026 — Present",
    role: "BI & Data Analyst",
    organization: "Telecom Egypt (WE)",
    kind: "Professional experience",
    description:
      "Turning wholesale and retail operational questions into reliable reporting, reusable models, and clear next steps for cross-functional teams.",
    highlights: [
      "Owned reporting from source review through stakeholder handoff.",
      "Created reusable metric definitions and dashboard patterns.",
      "Partnered with department heads across international traffic, roaming, and collections on decision-ready analysis.",
    ],
    tools: ["Power BI", "SQL", "Python", "dbt"],
    current: true,
  },
  {
    period: "2025",
    role: "Analytics Associate",
    organization: "Z2DATA",
    kind: "Contract project",
    description:
      "Turning electronic component and supplier data into clear dashboards and early supply-risk signals for sourcing and procurement teams.",
    highlights: [
      "Analyzed electronic component and supplier data to support sourcing, procurement, and supply chain strategy.",
      "Monitored supplier KPIs including lead time, product lifecycle status, and part availability to safeguard supply continuity and reduce risk.",
      "Reduced recurring spreadsheet preparation through repeatable queries.",
    ],
    tools: ["Excel", "SQL Server", "Power BI"],
  },
  {
    period: "2024",
    role: "Data Engineering Foundations",
    organization: "Ministry of Communications and Information Technology",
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
    period: "2018 — 2022",
    role: "B.Sc. Electrical and Control Engineering ",
    organization: "Benha University",
    kind: "Education",
    description:
      "A foundation in databases, programming, statistics, systems analysis, and communicating technical work.",
    highlights: [
      "Analyzed a 3-DOF rotational robot arm (kinematics and joint motion simulation) and applied Fourier analysis and filtering techniques in signal analysis coursework.",
      "Studied artificial intelligence fundamentals and applied intelligent optimization algorithms to engineering problems.",
      "Modeled a grid-connected PV system and optimized its performance using Genetic Algorithm and Grey Wolf Optimizer, comparing convergence speed and results under varying conditions.",
    ],
    tools: ["MATLAB · Simulink", "Genetic Algorithm", "Grey Wolf Optimizer", "Robotics", "Network Analysis", "AI"],
  },
];
