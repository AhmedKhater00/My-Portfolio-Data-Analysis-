import {
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  GraduationCap,
} from "lucide-react";
import { journey } from "../data/journey";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";

export function JourneySection() {
  return (
    <section
      className="section section--journey"
      id="journey"
      aria-labelledby="journey-title"
    >
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="The path so far"
            title="A career built one useful answer at a time."
            description="A sample timeline of the experience, practice, and learning behind the work."
          />
        </Reveal>
        <div className="timeline">
          {journey.map((item, index) => (
            <Reveal key={`${item.period}-${item.role}`} delay={index * 0.06}>
              <article
                className={`timeline-item${item.current ? " timeline-item--current" : ""}`}
              >
                <div className="timeline-rail">
                  <span className="timeline-node">
                    {item.current ? (
                      <span className="current-pulse" />
                    ) : (
                      <Check size={12} />
                    )}
                  </span>
                </div>
                <div className="timeline-content">
                  <div className="timeline-topline">
                    <span className="timeline-period">{item.period}</span>
                    <span
                      className={`timeline-kind${item.current ? " is-current" : ""}`}
                    >
                      {item.current ? (
                        <>
                          <i /> Current demo role
                        </>
                      ) : (
                        item.kind
                      )}
                    </span>
                  </div>
                  <div className="timeline-heading">
                    <div>
                      <h3>{item.role}</h3>
                      <p className="timeline-org">{item.organization}</p>
                    </div>
                    <span className="timeline-icon">
                      {item.kind === "Education" ? (
                        <GraduationCap size={18} />
                      ) : (
                        <BriefcaseBusiness size={18} />
                      )}
                    </span>
                  </div>
                  <p className="timeline-description">{item.description}</p>
                  <ul className="timeline-highlights">
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>
                        <span aria-hidden="true">↗</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                  <div className="tag-row">
                    {item.tools.map((tool) => (
                      <span className="tag" key={tool}>
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <a className="text-link timeline-link" href="#education">
          Education &amp; credentials <ArrowUpRight size={15} />
        </a>
      </div>
    </section>
  );
}
