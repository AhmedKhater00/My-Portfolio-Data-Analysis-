import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, BarChart3, Menu, Moon, Sun, X } from "lucide-react";
import { portfolio } from "../data/portfolio";

const links = [
  { label: "Home", id: "home" }, { label: "About", id: "about" }, { label: "Journey", id: "journey" },
  { label: "Skills", id: "skills" }, { label: "Projects", id: "projects" },
  { label: "Certificates", id: "certificates" }, { label: "Contact", id: "contact" },
];

export function Navbar({ theme, onToggleTheme }: { theme: "dark" | "light"; onToggleTheme: () => void }) {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const nodes = links.map(({ id }) => document.getElementById(id)).filter((node): node is HTMLElement => node !== null);
    if (!nodes.length || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: "-20% 0px -68% 0px", threshold: [0, 0.15, 0.35, 0.6] });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);
  return (
    <header className="site-header">
      <nav className="nav-wrap container" aria-label="Main navigation">
        <a href="#home" className="brand" onClick={closeMenu} aria-label={`${portfolio.brand} home`}>
          <span className="brand-mark"><BarChart3 size={19} strokeWidth={2.4} /></span>
          <span>{portfolio.brand.split(" ")[0]}<b>.</b></span>
        </a>
        <button className="icon-button menu-toggle" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="primary-menu" onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
        <div className={`nav-menu${menuOpen ? " nav-menu--open" : ""}`} id="primary-menu">
          <div className="nav-links">
            {links.map((link) => <motion.a key={link.id} href={`#${link.id}`} onClick={closeMenu} className={active === link.id ? "is-active" : ""} aria-current={active === link.id ? "location" : undefined} whileHover={{ y: -1 }} transition={{ duration: 0.16 }}>{link.label}</motion.a>)}
          </div>
          <div className="nav-actions">
            <button className="icon-button theme-toggle" type="button" onClick={onToggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
              {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <motion.a href="#contact" className="button button--small button--primary nav-cta" onClick={closeMenu} whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.2 }}>Hire Me <ArrowUpRight size={15} /></motion.a>
          </div>
        </div>
      </nav>
    </header>
  );
}
