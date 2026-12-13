import { lazy, Suspense, useEffect, useState } from "react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { HeroSection } from "./sections/HeroSection";
import { AboutSection } from "./sections/AboutSection";
import { JourneySection } from "./sections/JourneySection";
import { SkillsSection } from "./sections/SkillsSection";
import { ProjectsSection } from "./sections/ProjectsSection";
import { CredentialsSection } from "./sections/CredentialsSection";

import { portfolio } from "./data/portfolio";

const ContactSection = lazy(() =>
  import("./sections/ContactSection").then((module) => ({
    default: module.ContactSection,
  })),
);

const THEME_KEY = "portfolio-theme";

type Theme = "dark" | "light";

function getInitialTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  try {
    const saved = window.localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // localStorage مش متاح
  }
  return "dark";
}

function ContactFallback() {
  return (
    <section
      className="section section--contact"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">
            <span className="eyebrow-mark" /> Let’s make data more useful
          </p>
          <h2 id="contact-title">Have a question worth exploring?</h2>
          <p className="section-description">
            This demo form initializes in the browser. Contact details below
            are placeholders and should be replaced before launch.
          </p>
        </div>
        <div className="contact-lazy-fallback">
          <a
            className="button button--primary"
            href={`mailto:${portfolio.email}`}
          >
            Open demo email link
          </a>
          <span className="tag">Demo contact · not a real person</span>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.style.colorScheme = theme;
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      // تجاهل لو التخزين مش متاح
    }
  }, [theme]);

  return (
    <>
      <div className="site-shell" data-theme={theme}>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Navbar
          theme={theme}
          onToggleTheme={() =>
            setTheme((current) => (current === "dark" ? "light" : "dark"))
          }
        />
        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <JourneySection />
          <SkillsSection />
          <ProjectsSection />
          <CredentialsSection />
          <Suspense fallback={<ContactFallback />}>
            <ContactSection />
          </Suspense>
        </main>
        <Footer />
      </div>
    </>
  );
}