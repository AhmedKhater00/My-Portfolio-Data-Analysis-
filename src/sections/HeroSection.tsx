import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Database, GraduationCap, Sparkles, Workflow } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { portfolio } from "../data/portfolio";

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setRoleIndex((index) => (index + 1) % portfolio.roles.length), 2800);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="hero-grid container">
        <div className="hero-copy">
          <div className="demo-pill"><span className="status-dot" /> Demo profile · Data &amp; analytics</div>
          <p className="hero-greeting">{portfolio.greeting}</p>
          <h1 id="hero-title">{portfolio.name.split(" ")[0]} <span>{portfolio.name.split(" ").slice(1).join(" ")}</span></h1>
          <div className="hero-role"><span className="role-accent">{portfolio.roles[roleIndex]}</span><span className="role-divider">/</span><span>{portfolio.title}</span></div>
          <p className="hero-lede">{portfolio.heroStatement} <span>{portfolio.summary}</span></p>
          <div className="hero-meta">
            <span><GraduationCap size={16} /> Information Systems · demo graduate</span>
            <span><Workflow size={15} /> Analytics &amp; data products</span>
          </div>
          <div className="hero-actions">
            <a className="button button--primary" href="#projects">Explore projects <ArrowRight size={16} /></a>
            <a className="button button--quiet" href="#contact">Contact me <ArrowUpRight size={16} /></a>
          </div>
          <div className="hero-socials" aria-label="Demo social links">
            {portfolio.socials.map((social) => <a key={social.name} href={social.url} target="_blank" rel="noreferrer" aria-label={`${social.name} demo destination`} title={`${social.name} · demo destination`}>{social.name === "GitHub" ? <FaGithub size={17} /> : <FaLinkedinIn size={17} />}<span>{social.name}</span></a>)}
            <span className="social-note">Sample links · replace before launch</span>
          </div>
        </div>
        <div className="hero-visual" aria-label="Fictional portfolio portrait and data skills">
          <div className="hero-orbit hero-orbit--outer" />
          <div className="hero-orbit hero-orbit--inner" />
          <div className="hero-glow" />
          <div className="hero-spark hero-spark--one" /><div className="hero-spark hero-spark--two" /><div className="hero-spark hero-spark--three" />
          <div className="hero-portrait-frame">
            <img src={portfolio.profileImage} alt={`Fictional demo portrait representing ${portfolio.name}`} width="440" height="440" fetchPriority="high" decoding="async" onError={(event) => { event.currentTarget.src = "/images/portrait-placeholder.svg"; }} />
            <span className="portrait-badge"><Sparkles size={14} /> Data storyteller</span>
          </div>
          <div className="floating-chip chip-sql"><span className="chip-icon"><Database size={18} /></span><span><b>SQL</b><small>Advanced</small></span><i className="chip-dot" /></div>
          <div className="floating-chip chip-bi"><span className="chip-icon chip-icon--violet"><Sparkles size={18} /></span><span><b>Power BI</b><small>Decision-ready</small></span><i className="chip-dot" /></div>
          <div className="floating-chip chip-pipeline"><span className="chip-icon"><Workflow size={17} /></span><span><b>Data pipelines</b><small>Reliable by design</small></span></div>
          <div className="hero-visual-caption"><span className="caption-line" />A sample profile, built around the work</div>
        </div>
      </div>
      <div className="hero-bottom container">
        <div className="hero-stats" aria-label="Sample portfolio highlights">
          {portfolio.stats.map((stat) => <div className="hero-stat" key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}
        </div>
        <a href="#about" className="scroll-cue"><span>Scroll to explore</span><ArrowDown size={15} /></a>
      </div>
    </section>
  );
}
