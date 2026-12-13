import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowUpRight, Check, ExternalLink, X } from "lucide-react";
import type { Project } from "../data/types";
import { ProjectPreview } from "./ProjectPreview";

export function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (project && !dialog.open) {
      openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setIsClosing(false);
      dialog.showModal();
      closeButtonRef.current?.focus();
    }
    if (!project && dialog.open) dialog.close();
    return () => {
      if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
    };
  }, [project]);

  useEffect(() => { setShowPreview(false); }, [project?.id]);

  const dismiss = () => {
    if (isClosing) return;
    setIsClosing(true);
    closeTimerRef.current = window.setTimeout(() => {
      if (dialogRef.current?.open) dialogRef.current.close();
    }, 320);
  };

  const repoUrl = project ? `https://github.com/search?q=${encodeURIComponent(project.githubQuery)}&type=repositories` : "https://github.com/";
  return (
    <dialog ref={dialogRef} className="project-dialog" data-closing={isClosing} aria-modal="true" aria-labelledby="project-dialog-title" onClose={() => {
      if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
      onClose();
      const opener = openerRef.current;
      if (opener?.isConnected) requestAnimationFrame(() => opener.focus());
    }} onCancel={(event) => { event.preventDefault(); dismiss(); }} onClick={(event) => {
      const bounds = event.currentTarget.getBoundingClientRect();
      const outside = event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom;
      if (outside) dismiss();
    }}>
      {project && <div className="dialog-panel">
        <div className="dialog-topbar"><span className="dialog-label"><i /> {showPreview ? "INTERACTIVE PREVIEW" : "CASE STUDY · DEMO"}</span><button ref={closeButtonRef} type="button" className="icon-button" onClick={dismiss} aria-label="Close project details"><X size={17} /></button></div>
        {showPreview ? <>
          <div className="dialog-heading"><button type="button" className="back-link" onClick={() => setShowPreview(false)}><ArrowLeft size={14} /> Back to case study</button><h2 id="project-dialog-title">{project.title}</h2><p>A self-contained visual preview using illustrative sample data. No external dashboard or client system is connected.</p></div>
          <div className="dialog-preview"><ProjectPreview project={project} /></div>
          <div className="dialog-note"><span className="status-dot" /> Demonstration visualization · sample figures only</div>
        </> : <>
          <div className="dialog-heading"><p className="eyebrow"><span className="eyebrow-mark" />{project.category} · {project.year}</p><h2 id="project-dialog-title">{project.title}</h2><p>{project.description}</p></div>
          <div className="dialog-preview"><ProjectPreview project={project} /></div>
          <div className="dialog-columns"><div><h3>What this project explores</h3><ul className="dialog-outcomes">{project.outcomes.map((outcome) => <li key={outcome}><Check size={15} />{outcome}</li>)}</ul><div className="tag-row">{project.stack.map((tool) => <span className="tag" key={tool}>{tool}</span>)}</div></div><div className="dialog-metrics">{project.metrics.map((metric) => <div key={metric.label}><b>{metric.value}</b><span>{metric.label}</span></div>)}</div></div>
          <div className="dialog-actions"><button type="button" className="button button--primary" onClick={() => setShowPreview(true)}>Open live preview <ArrowUpRight size={15} /></button><a className="button button--quiet" href={repoUrl} target="_blank" rel="noreferrer">Search GitHub <ExternalLink size={15} /></a></div>
          <p className="dialog-footnote">Portfolio demonstration only. Metrics are illustrative and do not represent client outcomes.</p>
        </>}
      </div>}
    </dialog>
  );
}
