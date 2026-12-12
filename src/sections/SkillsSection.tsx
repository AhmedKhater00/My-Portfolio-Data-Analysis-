import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { skillGroups } from "../data/skills";
import { resolveIcon } from "../lib/icons";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";

export function SkillsSection() {
  return (
    <section className="section section--skills" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <Reveal><SectionHeading eyebrow="Tools & expertise" title="A toolkit for the whole data lifecycle." description="Skills are shown as qualitative demo labels rather than misleading percentages. Adjust names and levels in the centralized skills data." /></Reveal>
        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = resolveIcon(group.icon);
            return <Reveal key={group.id} delay={index * 0.035}><motion.article className={`skill-card${index === 0 ? " skill-card--featured" : ""}`} whileHover={{ y: -3 }} transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}>
              <div className="skill-card-heading"><span className="skill-icon"><Icon size={19} /></span><span className="skill-count">0{index + 1}</span></div>
              <h3>{group.title}</h3><p className="skill-description">{group.description}</p>
              <div className="skill-list">{group.skills.map((skill) => <div className="skill-item" key={skill.name}><span className="skill-bullet" /><span className="skill-name">{skill.name}</span><span className="skill-level">{skill.level}</span></div>)}</div>
            </motion.article></Reveal>;
          })}
        </div>
        <div className="skills-footnote"><span>Qualitative levels · Demo data</span><a href="#projects" className="text-link">See these skills in action <ArrowUpRight size={14} /></a></div>
      </div>
    </section>
  );
}
