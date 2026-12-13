import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { ArrowUpRight, BarChart3, Menu, Moon, Sun, X } from "lucide-react";
import { portfolio } from "../data/portfolio";

const links = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Journey", id: "journey" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Certificates", id: "certificates" },
  { label: "Contact", id: "contact" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function Navbar({
  theme,
  onToggleTheme,
}: {
  theme: "dark" | "light";
  onToggleTheme: () => void;
}) {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
 const [entered, setEntered] = useState(
  () =>
    typeof document === "undefined" ||
    !document.documentElement.classList.contains("is-loading"),
);
  const headerRef = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    mass: 0.25,
  });

  // الهيدر يدخل بعد ما الـ Preloader يخلص
  useEffect(() => {
    if (entered) return;
    const onDone = () => setEntered(true);
    window.addEventListener("preloader:done", onDone, { once: true });
    return () => window.removeEventListener("preloader:done", onDone);
  }, [entered]);

  // تغيير شكل الهيدر عند السكرول
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // السكشن الحالي
  useEffect(() => {
    const nodes = links
      .map(({ id }) => document.getElementById(id))
      .filter((node): node is HTMLElement => node !== null);
    if (!nodes.length || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-20% 0px -68% 0px", threshold: [0, 0.15, 0.35, 0.6] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  // قفل القايمة بـ Escape أو الضغط بره
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };
    const onPointer = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) closeMenu();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [menuOpen, closeMenu]);

  // لو الشاشة كبرت والقايمة مفتوحة
  useEffect(() => {
    const media = window.matchMedia("(min-width: 801px)");
    const onChange = () => media.matches && closeMenu();
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [closeMenu]);

  const iconTransition = { duration: reduceMotion ? 0 : 0.28, ease: EASE };

  return (
    <motion.header
      ref={headerRef}
      className={`site-header${scrolled ? " is-scrolled" : ""}`}
      initial={reduceMotion ? false : { y: -84, opacity: 0 }}
      animate={entered ? { y: 0, opacity: 1 } : { y: -84, opacity: 0 }}
      transition={{ duration: 0.75, ease: EASE, delay: 0.1 }}
    >
      <motion.span
        className="scroll-progress"
        style={{ scaleX: progress }}
        aria-hidden="true"
      />
      <nav className="nav-wrap container" aria-label="Main navigation">
        <a
          href="#home"
          className="brand"
          onClick={closeMenu}
          aria-label={`${portfolio.brand} home`}
        >
          <motion.span
            className="brand-mark"
            whileHover={reduceMotion ? undefined : { rotate: -8, scale: 1.08 }}
            transition={{ duration: 0.25, ease: EASE }}
          >
            <BarChart3 size={19} strokeWidth={2.4} />
          </motion.span>
          <span>
            {portfolio.brand.split(" ")[0]}
            <b>.</b>
          </span>
        </a>
        <button
          className="icon-button menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="primary-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={menuOpen ? "close" : "open"}
              className="icon-swap"
              initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
              transition={iconTransition}
            >
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </motion.span>
          </AnimatePresence>
        </button>
        <div
          className={`nav-menu${menuOpen ? " nav-menu--open" : ""}`}
          id="primary-menu"
        >
          <div className="nav-links">
            {links.map((link, index) => {
              const isActive = active === link.id;
              return (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={closeMenu}
                  className={`nav-link${isActive ? " is-active" : ""}`}
                  aria-current={isActive ? "location" : undefined}
                  style={{ ["--i" as string]: index }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.16 }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="nav-pill"
                      aria-hidden="true"
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 420, damping: 36 }
                      }
                    />
                  )}
                  <span className="nav-link-label">{link.label}</span>
                </motion.a>
              );
            })}
          </div>
          <div className="nav-actions">
            <button
              className="icon-button theme-toggle"
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  className="icon-swap"
                  initial={{ rotate: -100, opacity: 0, scale: 0.5 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 100, opacity: 0, scale: 0.5 }}
                  transition={iconTransition}
                >
                  {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
                </motion.span>
              </AnimatePresence>
            </button>
            <motion.a
              href="#contact"
              className="button button--small button--primary nav-cta"
              onClick={closeMenu}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              <span className="nav-cta-shine" aria-hidden="true" />
              Hire Me <ArrowUpRight size={15} />
            </motion.a>
          </div>
        </div>
      </nav>
    </motion.header>
  );
}