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

const ContactSection = lazy(() => import("./sections/ContactSection").then((module) => ({ default: module.ContactSection })));

function ContactFallback() {
  return <section className="section section--contact" id="contact" aria-labelledby="contact-title"><div className="container"><div className="section-heading"><p className="eyebrow"><span className="eyebrow-mark" /> Let’s make data more useful</p><h2 id="contact-title">Have a question worth exploring?</h2><p className="section-description">This demo form initializes in the browser. Contact details below are placeholders and should be replaced before launch.</p></div><div className="contact-lazy-fallback"><a className="button button--primary" href={`mailto:${portfolio.email}`}>Open demo email link</a><span className="tag">Demo contact · not a real person</span></div></div></section>;
}

export default function App() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  useEffect(() => {
    const saved = window.localStorage.getItem("portfolio-theme");
    if (saved === "light" || saved === "dark") setTheme(saved);
  }, []);
  useEffect(() => {
    document.documentElement.style.colorScheme = theme;
    window.localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    let cancelled = false;
    let observer: MutationObserver | null = null;
    let refreshFrame = 0;

    void import("aos").then(({ default: AOS }) => {
      if (cancelled) return;

      AOS.init({
        duration: 780,
        easing: "ease-out-cubic",
        offset: 110,
        once: true,
        mirror: false,
        disableMutationObserver: true,
      });

      const root = document.getElementById("root");
      if (!root) return;

      observer = new MutationObserver(() => {
        if (refreshFrame) window.cancelAnimationFrame(refreshFrame);
        refreshFrame = window.requestAnimationFrame(() => AOS.refreshHard());
      });
      observer.observe(root, { childList: true, subtree: true });
      AOS.refreshHard();
    }).catch(() => undefined);

    return () => {
      cancelled = true;
      observer?.disconnect();
      if (refreshFrame) window.cancelAnimationFrame(refreshFrame);
    };
  }, []);

  return <div className="site-shell" data-theme={theme}>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Navbar theme={theme} onToggleTheme={() => setTheme((current) => current === "dark" ? "light" : "dark")} />
    <main id="main-content">
      <HeroSection />
      <AboutSection />
      <JourneySection />
      <SkillsSection />
      <ProjectsSection />
      <CredentialsSection />
      <Suspense fallback={<ContactFallback />}><ContactSection /></Suspense>
    </main>
    <Footer />
  </div>;
}
