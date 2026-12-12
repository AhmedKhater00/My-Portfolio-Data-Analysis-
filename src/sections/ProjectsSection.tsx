import { lazy, Suspense, useState } from "react";
import { ArrowUpRight, ExternalLink, Layers3 } from "lucide-react";
import type { Project, ProjectCategory } from "../data/types";
import { projects } from "../data/projects";
import { ProjectPreview } from "../components/ProjectPreview";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";

const FeaturedCarousel = lazy(() => import("../components/FeaturedCarousel").then((module) => ({ default: module.FeaturedCarousel })));
const ProjectDialog = lazy(() => import("../components/ProjectDialog").then((module) => ({ default: module.ProjectDialog })));
const filters: Array<"All work" | ProjectCategory> = ["All work", "BI & Dashboards", "Data Engineering", "Analytics & AI", "Databases"];

function ProjectCard({ project, onOpen }: { project: Project; onOpen: (project: Project) => void }) {
  return <article className="project-card">
    <div className="project-card-visual"><ProjectPreview project={project} compact /><span className="project-category">{project.category}</span></div>
    <div className="project-card-body">
      <div className="project-card-meta"><span>{project.year} · Demo case study</span><span className="project-index">{project.id.slice(0, 2).toUpperCase()}</span></div>
      <h3>{project.title}</h3><p>{project.description}</p>
      <div className="tag-row">{project.stack.slice(0, 4).map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
      <div className="project-metrics">{project.metrics.map((metric) => <span key={metric.label}><b>{metric.value}</b><small>{metric.label}</small></span>)}</div>
      <div className="project-actions">
        <button className="project-open" type="button" onClick={() => onOpen(project)}>View project <ArrowUpRight size={15} /></button>
        <a className="project-external" href={`https://github.com/search?q=${encodeURIComponent(project.githubQuery)}&type=repositories`} target="_blank" rel="noreferrer" aria-label={`Search GitHub repositories for ${project.title}`} title="Search public GitHub repositories"><ExternalLink size={16} /><span>GitHub</span></a>
      </div>
    </div>
  </article>;
}

function FeaturedFallback({ onOpen }: { onOpen: (project: Project) => void }) {
  return <div className="featured-fallback">{projects.filter((project) => project.featured).map((project, index) => <button className="featured-slide" key={project.id} type="button" onClick={() => onOpen(project)} aria-label={`Open featured project: ${project.title}`}><ProjectPreview project={project} compact /><div className="featured-overlay"><span className="featured-number">0{index + 1} / FEATURED</span><strong>{project.title}</strong><span>{project.category} <ArrowUpRight size={14} /></span></div></button>)}</div>;
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All work");
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const featured = projects.filter((project) => project.featured);
  const filtered = filter === "All work" ? projects : projects.filter((project) => project.category === filter);

  return <section className="section section--projects" id="projects" aria-labelledby="projects-title">
    <div className="container">
      <Reveal><div className="projects-heading-row"><SectionHeading eyebrow="Selected work · demo data" title="Built to make the numbers useful." description="A few representative projects across business intelligence, reliable data foundations, and applied analytics." /></div></Reveal>
      <div className="featured-projects">
        <div className="featured-kicker"><span><Layers3 size={15} /> FEATURED CASE STUDIES</span><span>01 — 03</span></div>
        <Suspense fallback={<FeaturedFallback onOpen={setActiveProject} />}><FeaturedCarousel projects={featured} onOpen={setActiveProject} /></Suspense>
      </div>
      <div className="project-library-heading"><div><p className="eyebrow"><span aria-hidden="true" className="eyebrow-mark" /> The project library</p><h3>Explore the full collection</h3></div><span className="project-count">{filtered.length.toString().padStart(2, "0")} projects shown</span></div>
      <div className="project-filters" role="group" aria-label="Filter projects by category">{filters.map((category) => <button type="button" className={`filter-chip${filter === category ? " is-selected" : ""}`} key={category} onClick={() => setFilter(category)} aria-pressed={filter === category}>{category}</button>)}</div>
      <div className="project-grid" aria-live="polite">{filtered.map((project, index) => <Reveal key={project.id} delay={(index % 3) * 0.045}><ProjectCard project={project} onOpen={setActiveProject} /></Reveal>)}</div>
      <div className="project-disclaimer"><span className="status-dot" /> All figures and case studies are sample portfolio content, not client results.</div>
    </div>
    {activeProject && <Suspense fallback={null}><ProjectDialog project={activeProject} onClose={() => setActiveProject(null)} /></Suspense>}
  </section>;
}
