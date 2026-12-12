import { useState } from "react";
import { ArrowUpRight, Award, BookOpen, Check, GraduationCap, X } from "lucide-react";
import { certificates, education } from "../data/credentials";
import type { CertificateItem } from "../data/types";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";

function CertificateDialog({ certificate, onClose }: { certificate: CertificateItem | null; onClose: () => void }) {
  if (!certificate) return null;
  return <div className="certificate-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}><section className="certificate-dialog" role="dialog" aria-modal="true" aria-labelledby="certificate-title">
    <div className="dialog-topbar"><span className="dialog-label"><i /> SAMPLE CREDENTIAL</span><button type="button" className="icon-button" onClick={onClose} aria-label="Close credential details"><X size={17} /></button></div>
    <div className={`certificate-seal seal--${certificate.color}`}><Award size={27} /></div><p className="eyebrow">{certificate.issuer}</p><h2 id="certificate-title">{certificate.name}</h2><p className="certificate-issuer">Issued {certificate.year} · Demo record</p><div className="credential-id"><span>DEMO CREDENTIAL ID</span><b>{certificate.credential}</b></div><p className="dialog-footnote">This is fictional sample content, not a real certificate or verification record.</p><button type="button" className="button button--primary dialog-close" onClick={onClose}>Done <Check size={15} /></button>
  </section></div>;
}

export function CredentialsSection() {
  const [activeCertificate, setActiveCertificate] = useState<CertificateItem | null>(null);
  return <>
    <section className="section section--credentials" id="education" aria-labelledby="education-title">
      <div className="container">
        <Reveal><SectionHeading eyebrow="Learning & foundations" title="Strong fundamentals, always in progress." description="Demo education and training records—replace these entries with verified details before sharing your portfolio." /></Reveal>
        <div className="education-layout">
          <div className="education-list">{education.map((item, index) => <Reveal key={item.degree} delay={index * 0.05}><article className="education-card"><span className="education-icon">{index === 0 ? <GraduationCap size={21} /> : <BookOpen size={20} />}</span><div><span className="timeline-period">{item.period}</span><h3>{item.degree}</h3><p>{item.institution}</p><small>{item.detail}</small></div><ArrowUpRight className="education-arrow" size={16} /></article></Reveal>)}</div>
          <aside className="education-note"><span className="note-icon"><Award size={20} /></span><p className="eyebrow">Learning mindset</p><h3>Every project is a chance to sharpen the craft.</h3><p>New tools matter; clear thinking, sound data, and useful communication matter more.</p><a href="#projects" className="text-link">See applied work <ArrowUpRight size={14} /></a></aside>
        </div>
      </div>
    </section>
    <section className="section section--certificates" id="certificates" aria-labelledby="certificates-title">
      <div className="container">
        <Reveal><div className="certificates-heading"><SectionHeading eyebrow="Proof of learning · demo" title="Certificates & credentials." description="Sample credential cards that are intentionally marked as demo records." /><span className="certificate-count"><Award size={15} /> {certificates.length.toString().padStart(2, "0")} sample records</span></div></Reveal>
        <div className="certificate-grid">{certificates.map((certificate, index) => <Reveal key={certificate.credential} delay={index * 0.04}><article className="certificate-card"><div className={`certificate-top certificate-top--${certificate.color}`}><div className="certificate-emblem"><Award size={21} /></div><span>DEMO · {certificate.year}</span></div><div className="certificate-body"><span className="certificate-issuer">{certificate.issuer}</span><h3>{certificate.name}</h3><button type="button" className="text-link" onClick={() => setActiveCertificate(certificate)}>View credential details <ArrowUpRight size={14} /></button></div></article></Reveal>)}</div>
        <div className="certificate-note"><Check size={15} /> Demo credentials only; no real certificate files or verification URLs are claimed.</div>
      </div>
    </section>
    <CertificateDialog certificate={activeCertificate} onClose={() => setActiveCertificate(null)} />
  </>;
}
