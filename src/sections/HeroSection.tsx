import { useEffect, useRef, useState } from "react";
import {
  animate as animateNumber,
  motion,
  stagger,
  useAnimate,
  useInView,
  useReducedMotion,
} from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Database,
  GraduationCap,
  Sparkles,
  Workflow,
} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { portfolio } from "../data/portfolio";

// الأدوار بتيجي من ملف الـ portfolio مباشرة
const animatedRoles: readonly string[] = portfolio.roles;

// أطول دور، بيستخدم لحجز العرض عشان الـ layout ما يهتزش وإنت بتكتب
const longestRole = animatedRoles.reduce(
  (longest, role) => (role.length > longest.length ? role : longest),
  "",
);

function AnimatedStat({ value, label }: { value: string; label: string }) {
  const valueRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(valueRef, { once: true, amount: 0.75 });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const element = valueRef.current;
    const match = /^([^\d]*)([\d,]+)(.*)$/.exec(value);
    if (!element || !isInView || !match || reduceMotion) return;

    const [, prefix, rawNumber, suffix] = match;
    const target = Number(rawNumber.replaceAll(",", ""));
    if (!Number.isFinite(target)) return;

    const controls = animateNumber(0, target, {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (current) => {
        element.textContent = `${prefix}${Math.round(current).toLocaleString()}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [isInView, reduceMotion, value]);

  return (
    <div className="hero-stat">
      <motion.strong ref={valueRef}>{value}</motion.strong>
      <span>{label}</span>
    </div>
  );
}

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedRole, setTypedRole] = useState("");
  const [announcedRole, setAnnouncedRole] = useState<string>(animatedRoles[0]);
  const [scope, animate] = useAnimate();
  const reduceMotion = useReducedMotion();

  // عنوان الـ hero: لو مفيش title في الداتا بنبنيه من أول دورين
  const heroTitle =
    "title" in portfolio && portfolio.title
      ? portfolio.title
      : animatedRoles.slice(0, 2).join(" · ");

  useEffect(() => {
    if (reduceMotion) return;
    const controls = animate(
      "[data-hero-step]",
      { opacity: [0, 1], y: [12, 0] },
      {
        duration: 0.65,
        delay: stagger(0.055, { startDelay: 0.04 }),
        ease: [0.22, 1, 0.36, 1],
      },
    );
    return () => controls.stop();
  }, [animate, reduceMotion]);

  useEffect(() => {
    if (reduceMotion) {
      setTypedRole(animatedRoles[0]);
      setAnnouncedRole(animatedRoles[0]);
      return;
    }

    const role = animatedRoles[roleIndex];
    let character = 0;
    let deleting = false;
    let timeout = 0;
    setTypedRole("");

    const deleteNext = () => {
      if (!deleting) return;
      character -= 1;
      setTypedRole(role.slice(0, character));
      if (character > 0) timeout = window.setTimeout(deleteNext, 65);
      else setRoleIndex((index) => (index + 1) % animatedRoles.length);
    };

    const typeNext = () => {
      character += 1;
      setTypedRole(role.slice(0, character));
      if (character < role.length) {
        timeout = window.setTimeout(typeNext, 115);
      } else {
        setAnnouncedRole(role);
        timeout = window.setTimeout(() => {
          deleting = true;
          deleteNext();
        }, 1400);
      }
    };

    timeout = window.setTimeout(typeNext, 115);
    return () => window.clearTimeout(timeout);
  }, [reduceMotion, roleIndex]);

  return (
    <section
      ref={scope}
      className="hero-section"
      id="home"
      aria-labelledby="hero-title"
    >
      <div className="hero-grid container">
        <div className="hero-copy">
          <div className="demo-pill" data-hero-step>
            <span className="status-dot" /> Profile · Data &amp; analytics
          </div>
          <p className="hero-greeting" data-hero-step>
            {portfolio.greeting}
          </p>
          <h1 id="hero-title" data-hero-step>
            {portfolio.name.split(" ")[0]}{" "}
            <span>{portfolio.name.split(" ").slice(1).join(" ")}</span>
          </h1>
          <div className="hero-role" data-hero-step>
            <span className="role-accent" aria-hidden="true">
              <span className="role-current">
                {reduceMotion ? animatedRoles[0] : typedRole}
              </span>
              <span className="role-measure">{longestRole}</span>
            </span>
            <span className="sr-only" aria-live="polite" aria-atomic="true">
              {announcedRole}
            </span>
            
          </div>
          <p className="hero-lede" data-hero-step>
            {portfolio.heroStatement} <span>{portfolio.summary}</span>
          </p>
          <div className="hero-meta" data-hero-step>
            <span>
              <GraduationCap size={16} /> Electrical & Control Engineer · graduate
            </span>
            <span>
              <Workflow size={15} /> Analytics &amp; data products
            </span>
          </div>
          <div className="hero-actions" data-hero-step>
            <motion.a
              className="button button--primary"
              href="#projects"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              Explore projects <ArrowRight size={16} />
            </motion.a>
            <motion.a
              className="button button--quiet"
              href="#contact"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              Contact me <ArrowUpRight size={16} />
            </motion.a>
          </div>
          <div
            className="hero-socials"
            aria-label="Demo social links"
            data-hero-step
          >
            {portfolio.socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`${social.name} demo destination`}
                title={`${social.name} · demo destination`}
              >
                <motion.span
                  aria-hidden="true"
                  whileHover={{ rotate: -6, scale: 1.12 }}
                  transition={{ duration: 0.18 }}
                >
                  {social.name === "GitHub" ? (
                    <FaGithub size={17} />
                  ) : (
                    <FaLinkedinIn size={17} />
                  )}
                </motion.span>
                <span>{social.name}</span>
              </a>
            ))}
        
          </div>
        </div>
        <div
          className="hero-visual"
          aria-label="Fictional portfolio portrait and data skills"
        >
          <div className="hero-orbit hero-orbit--outer" />
          <div className="hero-orbit hero-orbit--inner" />
          <div className="hero-glow" />
          <div className="hero-spark hero-spark--one" />
          <div className="hero-spark hero-spark--two" />
          <div className="hero-spark hero-spark--three" />
          <div className="hero-portrait-frame">
            <img
              src={portfolio.profileImage}
              alt={`Fictional demo portrait representing ${portfolio.name}`}
              width="440"
              height="440"
              fetchPriority="high"
              decoding="async"
              onError={(event) => {
                event.currentTarget.src = "/images/portrait-placeholder.svg";
              }}
            />
            <span className="portrait-badge">
              <Sparkles size={14} /> Data storyteller
            </span>
          </div>
          <div className="floating-chip chip-sql">
            <span className="chip-icon">
              <Database size={18} />
            </span>
            <span>
              <b>SQL</b>
              <small>Advanced</small>
            </span>
            <i className="chip-dot" />
          </div>
          <div className="floating-chip chip-bi">
            <span className="chip-icon chip-icon--violet">
              <Sparkles size={18} />
            </span>
            <span>
              <b>Power BI</b>
              <small>Decision-ready</small>
            </span>
            <i className="chip-dot" />
          </div>
          <div className="floating-chip chip-pipeline">
            <span className="chip-icon">
              <Workflow size={17} />
            </span>
            <span>
              <b>Data pipelines</b>
              <small>Reliable by design</small>
            </span>
          </div>
        
        </div>
      </div>
      <div className="hero-bottom container">
        <div className="hero-stats" aria-label="Sample portfolio highlights">
          {portfolio.stats.map((stat) => (
            <AnimatedStat
              key={stat.label}
              value={stat.value}
              label={stat.label}
            />
          ))}
        </div>
        <a href="#about" className="scroll-cue">
          <span>Scroll to explore</span>
          <ArrowDown size={15} />
        </a>
      </div>
    </section>
  );
}