import type { Project } from "./types";

export const projects: Project[] = [
  {
    id: "retail-pulse",
    title: "Retail performance, at a glance",
    category: "BI & Dashboards",
    description:
      "A decision-focused sales and margin workspace that brings product, region, and channel performance into one calm view.",
    stack: ["Power BI", "DAX", "SQL", "Star schema"],
    metrics: [
      { value: "$2.4M", label: "sample revenue" },
      { value: "18", label: "markets" },
    ],
    outcomes: [
      "Reconciled finance and order facts into one model.",
      "Added contribution-margin and year-over-year measures.",
      "Designed a guided overview-to-detail drill path.",
    ],
    year: "2026",
    featured: true,
    preview: "bars",
    githubQuery: "retail-sales-dashboard-power-bi",
  },
  {
    id: "streamline-etl",
    title: "Streamline: orders to insight",
    category: "Data Engineering",
    description:
      "A modular batch-ingestion pattern that validates, deduplicates, and loads order data into analytics-ready tables.",
    stack: ["Python", "SQL", "Airflow", "PostgreSQL"],
    metrics: [
      { value: "1.2M", label: "sample rows" },
      { value: "4", label: "pipeline stages" },
    ],
    outcomes: [
      "Separated ingestion, quality checks, and warehouse loads.",
      "Captured invalid rows for review instead of silently dropping them.",
      "Made daily runs observable with clear status and retry states.",
    ],
    year: "2026",
    featured: true,
    preview: "flow",
    githubQuery: "python-etl-pipeline-postgres-airflow",
  },
  {
    id: "customer-signals",
    title: "Customer signals & retention",
    category: "Analytics & AI",
    description:
      "An exploratory customer-retention model and cohort view that gives account teams earlier, explainable signals.",
    stack: ["Python", "Pandas", "scikit-learn", "Plotly"],
    metrics: [
      { value: "6", label: "cohort groups" },
      { value: "14%", label: "sample lift" },
    ],
    outcomes: [
      "Built a repeatable feature set from product events.",
      "Benchmarked a transparent baseline before testing a model.",
      "Translated results into a prioritized intervention list.",
    ],
    year: "2025",
    featured: true,
    preview: "line",
    githubQuery: "customer-retention-cohort-analysis-python",
  },
  {
    id: "inventory-watch",
    title: "Inventory planning signals",
    category: "BI & Dashboards",
    description:
      "A replenishment view that balances stock coverage, service levels, and supplier lead-time across a demo catalog.",
    stack: ["Power BI", "DAX", "Excel", "SQL Server"],
    metrics: [
      { value: "320", label: "sample SKUs" },
      { value: "9", label: "risk flags" },
    ],
    outcomes: [
      "Highlighted products approaching stock-out thresholds.",
      "Compared supplier lead-time against recent demand patterns.",
      "Kept exceptions front-and-center for faster review.",
    ],
    year: "2025",
    featured: false,
    preview: "grid",
    githubQuery: "inventory-planning-power-bi-dashboard",
  },
  {
    id: "service-warehouse",
    title: "Service operations warehouse",
    category: "Databases",
    description:
      "A compact dimensional model for ticket, agent, and customer activity, prepared for trustworthy operational reporting.",
    stack: ["SQL", "PostgreSQL", "dbt", "Data modeling"],
    metrics: [
      { value: "7", label: "dimensions" },
      { value: "22", label: "core measures" },
    ],
    outcomes: [
      "Defined conformed dimensions around customer and date.",
      "Added tests for keys, freshness, and accepted ticket states.",
      "Documented definitions so teams can align on service KPIs.",
    ],
    year: "2025",
    featured: false,
    preview: "donut",
    githubQuery: "service-operations-data-warehouse-dbt",
  },
  {
    id: "city-mobility",
    title: "City mobility patterns",
    category: "Analytics & AI",
    description:
      "A notebook-led exploration of trip demand, peak periods, and neighborhood flows with an emphasis on readable evidence.",
    stack: ["Python", "Jupyter", "GeoPandas", "Seaborn"],
    metrics: [
      { value: "24", label: "sample zones" },
      { value: "3", label: "peak windows" },
    ],
    outcomes: [
      "Standardized time and location fields for comparison.",
      "Compared weekday and weekend movement patterns.",
      "Summarized useful planning questions for follow-up.",
    ],
    year: "2024",
    featured: false,
    preview: "line",
    githubQuery: "city-mobility-demand-analysis-python",
  },
];
