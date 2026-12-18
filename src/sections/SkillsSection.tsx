import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { skillGroups, toolItems } from "../data/skills";
import { resolveIcon, resolveToolIcon } from "../lib/icons";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import type { SkillItem } from "../data/types";

function SkillProgress({ skill, index }: { skill: SkillItem; index: number }) {
  const reduceMotion = useReducedMotion();
  const rowRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(rowRef, { once: true, amount: 0.35 });
  const [value, setValue] = useState(reduceMotion ? skill.proficiency : 0);
  useEffect(() => {
    if (reduceMotion) {
      setValue(skill.proficiency);
      return;
    }
    if (!isInView) return;
    let frame = 0;
    const startedAt = performance.now();
    const duration = 1450;
    const tick = (now: number) => {
      const progress = Math.min((now - startedAt) / duration, 1);
      setValue(Math.round((1 - Math.pow(1 - progress, 3)) * skill.proficiency));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isInView, reduceMotion, skill.proficiency]);
  return (
    <div className="skill-item" ref={rowRef}>
      <div className="skill-item-topline">
        <span className="skill-name">{skill.name}</span>
        <span className="skill-level">{value}%</span>
      </div>
      <div
        className="skill-progress-track"
        role="progressbar"
        aria-label={`${skill.name} proficiency`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
      >
        <motion.div
          className="skill-progress-fill"
          initial={
            reduceMotion ? { width: `${skill.proficiency}%` } : { width: 0 }
          }
          animate={{
            width: isInView || reduceMotion ? `${skill.proficiency}%` : 0,
          }}
          transition={{
            duration: 1.45,
            delay: index * 0.12,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
      </div>
    </div>
  );
}

export function SkillsSection() {
  return (
    <section
      className="section section--skills"
      id="skills"
      aria-labelledby="skills-title"
    >
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Tools & expertise"
            title="A toolkit for the whole data lifecycle."
            description="Skills are shown as editable qualitative labels with visual percentage cues, not as objectively assessed scores. Adjust names and levels in the centralized skills data."
          />
        </Reveal>
        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = resolveIcon(group.icon);
            return (
              <Reveal
                key={group.id}
                delay={index * 0.12}
                variant={index % 2 === 0 ? "fade-up" : "fade-right"}
              >
                <article
                  className={`skill-card${index === 0 ? " skill-card--featured" : ""}`}
                >
                  <div className="skill-card-heading">
                    <span className="skill-icon">
                      <Icon size={19} />
                    </span>
                    <span className="skill-count">0{index + 1}</span>
                  </div>
                  <h3>{group.title}</h3>
                  <p className="skill-description">{group.description}</p>
                  <div className="skill-list">
                    {group.skills.map((skill, skillIndex) => (
                      <SkillProgress
                        key={skill.name}
                        skill={skill}
                        index={skillIndex}
                      />
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
        <Reveal delay={0.35}>
          <div className="tools-heading-row">
            <div>
              <p className="section-eyebrow">Documented stack</p>
              <h3 className="tools-title">Tools & Technologies</h3>
            </div>
            <span className="tools-note">Editable portfolio inventory</span>
          </div>
        </Reveal>
        <div className="tools-grid" aria-label="Tools and technologies">
          {toolItems.map((tool, index) => {
            const ToolIcon = resolveToolIcon(tool.icon);
            return (
              <Reveal key={tool.id} delay={0.4 + index * 0.08}>
                <article className="tool-card" tabIndex={0}>
                  <span className="tool-icon">
                    <ToolIcon size={25} />
                  </span>
                  <span className="tool-card-copy">
                    <strong>{tool.name}</strong>
                    <small>{tool.description}</small>
                  </span>
                </article>
              </Reveal>
            );
          })}
        </div>
        <div className="skills-footnote">
          <span>Qualitative levels · Editable demo labels</span>
          <a href="#projects" className="text-link">
            See these skills in action <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
