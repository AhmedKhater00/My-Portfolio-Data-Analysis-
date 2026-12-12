import { ArrowUp, BarChart3 } from "lucide-react";
import { motion } from "motion/react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { portfolio } from "../data/portfolio";

const footerLinks = [{ label: "About", href: "#about" }, { label: "Journey", href: "#journey" }, { label: "Skills", href: "#skills" }, { label: "Projects", href: "#projects" }, { label: "Education", href: "#education" }, { label: "Contact", href: "#contact" }];

export function Footer() {
  return <footer className="site-footer" data-aos="fade-up"><div className="container"><div className="footer-main"><a href="#home" className="brand footer-brand"><span className="brand-mark"><BarChart3 size={18} /></span><span>{portfolio.brand.split(" ")[0]}<b>.</b></span></a><p>Making the space between raw data and clear decisions a little smaller.</p><div className="footer-socials">{portfolio.socials.map((item) => <motion.a key={item.name} href={item.url} target="_blank" rel="noreferrer" aria-label={`${item.name} demo destination`} whileHover={{ y: -2, scale: 1.05 }} whileTap={{ scale: 0.96 }} transition={{ duration: 0.18 }}>{item.name === "GitHub" ? <FaGithub size={16} /> : <FaLinkedinIn size={16} />}</motion.a>)}</div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} {portfolio.name} · Demo portfolio</span><nav aria-label="Footer navigation">{footerLinks.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}</nav><a className="back-to-top" href="#home" aria-label="Back to top">Back to top <ArrowUp size={14} /></a></div><p className="footer-demo-note">Fictional sample identity, metrics, credentials, and links. Replace before publication.</p></div></footer>;
}
