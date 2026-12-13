import type { Project } from "../data/types";

interface ProjectPreviewProps {
  project: Project;
  compact?: boolean;
}

const barHeights = [35, 58, 43, 72, 54, 87, 62, 78, 51, 92, 69, 84];

export function ProjectPreview({
  project,
  compact = false,
}: ProjectPreviewProps) {
  return (
    <div
      className={`project-art project-art--${project.preview}${compact ? " project-art--compact" : ""}`}
      aria-hidden="true"
    >
      <div className="art-topbar">
        <span className="art-brand">
          <i />
          NORTHSTAR<span className="art-slash">/</span>{" "}
          {project.category.split(" ")[0].toUpperCase()}
        </span>
        <span className="art-period">
          LAST 12 MONTHS <b>⌄</b>
        </span>
      </div>
      <div className="art-kpis">
        <div>
          <small>NET REVENUE</small>
          <b>{project.metrics[0]?.value}</b>
          <em>↗ 12.8%</em>
        </div>
        <div>
          <small>ACTIVE SEGMENTS</small>
          <b>{project.metrics[1]?.value}</b>
          <em>+6.2%</em>
        </div>
        <div>
          <small>DATA FRESHNESS</small>
          <b>98.6%</b>
          <em>● LIVE</em>
        </div>
      </div>
      <div className="art-chart-panel">
        <div className="art-chart-heading">
          <div>
            <b>
              {project.preview === "flow"
                ? "Pipeline health"
                : "Performance trend"}
            </b>
            <small>Sample portfolio visualization</small>
          </div>
          <span>⋯</span>
        </div>
        <div className="art-chart-area">
          <div className="art-y-labels">
            <i>$3m</i>
            <i>$2m</i>
            <i>$1m</i>
            <i>$0</i>
          </div>
          {project.preview === "bars" || project.preview === "grid" ? (
            <div className="art-bars">
              {barHeights.map((height, i) => (
                <i key={i} style={{ height: `${height}%` }} />
              ))}
            </div>
          ) : project.preview === "flow" ? (
            <div className="art-flow">
              <i>INGEST</i>
              <b>→</b>
              <i>VALIDATE</i>
              <b>→</b>
              <i>MODEL</i>
              <b>→</b>
              <i>REPORT</i>
            </div>
          ) : project.preview === "donut" ? (
            <div className="art-donut-wrap">
              <div className="art-donut">
                <b>82%</b>
                <small>resolved</small>
              </div>
              <div className="art-legend">
                <i />
                <span>In progress</span>
                <i />
                <span>Resolved</span>
                <i />
                <span>Escalated</span>
              </div>
            </div>
          ) : (
            <svg
              className="art-line-chart"
              viewBox="0 0 520 156"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient
                  id={`fade-${project.id}`}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0" stopColor="currentColor" stopOpacity=".26" />
                  <stop offset="1" stopColor="currentColor" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0 125 C36 116 37 78 80 92 S120 124 157 78 S204 105 244 63 S282 101 323 53 S367 73 403 43 S451 61 520 18 V156 H0Z"
                fill={`url(#fade-${project.id})`}
              />
              <path
                d="M0 125 C36 116 37 78 80 92 S120 124 157 78 S204 105 244 63 S282 101 323 53 S367 73 403 43 S451 61 520 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          )}
        </div>
        <div className="art-x-labels">
          <i>JAN</i>
          <i>MAR</i>
          <i>MAY</i>
          <i>JUL</i>
          <i>SEP</i>
          <i>NOV</i>
        </div>
      </div>
      {!compact && (
        <div className="art-footer">
          <span>
            <i />
            Demo model
          </span>
          <span>Updated just now</span>
          <span>•••</span>
        </div>
      )}
    </div>
  );
}
