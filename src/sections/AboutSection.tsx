import {
  ArrowUpRight,
  BrainCircuit,
  ChartNoAxesCombined,
  Database,
  Lightbulb,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { portfolio } from "../data/portfolio";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";

const differentiators = [
  {
    icon: BrainCircuit,
    title: "End-to-end thinking",
    copy: "Connect source data, transformation, modeling, and the question a dashboard needs to answer.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Decision-first visuals",
    copy: "Make the important signal easy to find, compare, and act on—without burying it in decoration.",
  },
  {
    icon: Database,
    title: "Trustworthy foundations",
    copy: "Use clear definitions, well-shaped tables, and practical checks to keep analysis dependable.",
  },
  {
    icon: Workflow,
    title: "Repeatable pipelines",
    copy: "Turn manual, fragile steps into transparent workflows that can be observed and improved.",
  },
  {
    icon: Lightbulb,
    title: "Curious problem solving",
    copy: "Start with context, test assumptions, and turn useful discoveries into focused next steps.",
  },
  {
    icon: ShieldCheck,
    title: "Clear collaboration",
    copy: "Document choices and explain trade-offs so teams can confidently use the result.",
  },


];

export function AboutSection() {
  return (
    <section
      className="section section--about"
      id="about"
      aria-labelledby="about-title"
    >
      <div className="container">
        <div className="about-intro">
          <Reveal className="about-copy" variant="fade-right">
            <SectionHeading
              eyebrow="A little about the approach"
              title="Good analysis starts with a better question."
              description={portfolio.about}
            />
            <a className="text-link" href="#journey">
              Explore my journey <ArrowUpRight size={15} />
            </a>
          </Reveal>
          <Reveal className="about-note" delay={0.08} variant="fade-left">
            <div className="note-icon">
              <Lightbulb size={21} />
            </div>
            <p className="eyebrow">What makes this approach different</p>
            <h3>“I don’t stop at the chart.”</h3>
            <p>
              From a reliable data model to a thoughtful interface, each step
              should make the next decision clearer.
            </p>
            <span className="note-index">
              01 <i /> 04
            </span>
          </Reveal>
        </div>
        <div className="feature-grid">
          {differentiators.map((item, index) => {
            const Icon = item.icon;
            const number = String(index + 1).padStart(2, "0");
            return (
              <Reveal key={item.title} delay={index * 0.035}>
                <article className="feature-card feature-card--pro">
                  <span className="feature-watermark" aria-hidden="true">
                    {number}
                  </span>
                  <div className="feature-head">
                    <span className="feature-icon">
                      <Icon size={20} strokeWidth={1.8} />
                    </span>
                    <span className="feature-number">{number}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                  <span className="feature-bar" aria-hidden="true" />
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}