import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Award, BookOpen, Check, GraduationCap, X } from "lucide-react";
import { A11y, Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper";
import { certificates, education } from "../data/credentials";
import type { CertificateItem } from "../data/types";
import { SectionHeading } from "../components/SectionHeading";
import { Reveal } from "../components/Reveal";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

function CertificateDialog({ certificate, onClose }: { certificate: CertificateItem | null; onClose: () => void }) {
  const dialogRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!certificate) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, [certificate, onClose]);

  if (!certificate) return null;
  return <div className="certificate-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section ref={dialogRef} className="certificate-dialog" role="dialog" aria-modal="true" aria-labelledby="certificate-title">
      <div className="dialog-topbar"><span className="dialog-label"><i /> SAMPLE CREDENTIAL</span><button ref={closeButtonRef} type="button" className="icon-button" onClick={onClose} aria-label="Close credential details"><X size={17} /></button></div>
      <div className={`certificate-seal seal--${certificate.color}`}><Award size={27} /></div>
      <p className="eyebrow">{certificate.issuer}</p>
      <h2 id="certificate-title">{certificate.name}</h2>
      <p className="certificate-issuer">Issued {certificate.year} · Demo record</p>
      <div className="credential-id"><span>DEMO CREDENTIAL ID</span><b>{certificate.credential}</b></div>
      <p className="dialog-footnote">This is fictional sample content, not a real certificate or verification record.</p>
      <button type="button" className="button button--primary dialog-close" onClick={onClose}>Done <Check size={15} /></button>
    </section>
  </div>;
}

export function CredentialsSection() {
  const [activeCertificate, setActiveCertificate] = useState<CertificateItem | null>(null);
  const swiperRef = useRef<SwiperInstance | null>(null);
  const reduceMotion = useReducedMotion();
  const closeDialog = useCallback(() => setActiveCertificate(null), []);

  useEffect(() => {
    const swiper = swiperRef.current;
    if (!swiper || !swiper.autoplay) return;
    if (activeCertificate || reduceMotion) swiper.autoplay.stop();
    else swiper.autoplay.start();
  }, [activeCertificate, reduceMotion]);

  return <>
    <section className="section section--credentials" id="education" aria-labelledby="education-title">
      <div className="container">
        <Reveal><SectionHeading eyebrow="Learning & foundations" title="Strong fundamentals, always in progress." description="Demo education and training records—replace these entries with verified details before sharing your portfolio." /></Reveal>
        <div className="education-layout">
          <div className="education-list">{education.map((item, index) => <Reveal key={item.degree} delay={index * 0.05}><article className="education-card"><span className="education-icon">{index === 0 ? <GraduationCap size={21} /> : <BookOpen size={20} />}</span><div><span className="timeline-period">{item.period}</span><h3>{item.degree}</h3><p>{item.institution}</p><small>{item.detail}</small></div><ArrowUpRight className="education-arrow" size={16} /></article></Reveal>)}</div>
          <aside className="education-note" data-aos="fade-left" data-aos-delay="80"><span className="note-icon"><Award size={20} /></span><p className="eyebrow">Learning mindset</p><h3>Every project is a chance to sharpen the craft.</h3><p>New tools matter; clear thinking, sound data, and useful communication matter more.</p><a href="#projects" className="text-link">See applied work <ArrowUpRight size={14} /></a></aside>
        </div>
      </div>
    </section>
    <section className="section section--certificates" id="certificates" aria-labelledby="certificates-title">
      <div className="container">
        <Reveal><div className="certificates-heading"><SectionHeading eyebrow="Proof of learning · demo" title="Certificates & credentials." description="Sample credential cards that are intentionally marked as demo records." /><span className="certificate-count"><Award size={15} /> {certificates.length.toString().padStart(2, "0")} sample records</span></div></Reveal>
        <Swiper
          className="certificate-swiper"
          modules={[Autoplay, Navigation, Pagination, A11y]}
          slidesPerView={1}
          spaceBetween={16}
          speed={800}
          loop={certificates.length >= 3}
          autoplay={reduceMotion ? false : { delay: 3500, disableOnInteraction: false, pauseOnMouseEnter: true, waitForTransition: true }}
          navigation
          pagination={{ clickable: true }}
          a11y={{ enabled: true, prevSlideMessage: "Previous certificate", nextSlideMessage: "Next certificate", paginationBulletMessage: "Go to certificate {{index}}" }}
          breakpoints={{ 640: { slidesPerView: 2, spaceBetween: 18 }, 1024: { slidesPerView: 3, spaceBetween: 22 } }}
          onSwiper={(swiper) => { swiperRef.current = swiper; }}
          onKeyDown={(event) => {
            if (event.target !== event.currentTarget) return;
            if (event.key === "ArrowLeft") { event.preventDefault(); swiperRef.current?.slidePrev(); }
            if (event.key === "ArrowRight") { event.preventDefault(); swiperRef.current?.slideNext(); }
          }}
          role="region"
          aria-roledescription="carousel"
          aria-label="Sample certificates carousel"
          tabIndex={0}
        >
          {certificates.map((certificate, index) => <SwiperSlide key={certificate.credential} data-aos="fade-up" data-aos-delay={Math.min(index * 60, 180)}>
            <motion.article className="certificate-card" whileHover={{ y: -3 }} transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}>
              <div className={`certificate-top certificate-top--${certificate.color}`}><div className="certificate-emblem"><Award size={21} /></div><span>DEMO · {certificate.year}</span></div>
              <div className="certificate-body"><span className="certificate-issuer">{certificate.issuer}</span><h3>{certificate.name}</h3><motion.button type="button" className="text-link" onClick={() => setActiveCertificate(certificate)} whileHover={{ x: 2 }} whileTap={{ scale: 0.98 }} transition={{ duration: 0.18 }}>View credential details <ArrowUpRight size={14} /></motion.button></div>
            </motion.article>
          </SwiperSlide>)}
        </Swiper>
        <div className="certificate-note" data-aos="fade-up"><Check size={15} /> Demo credentials only; no real certificate files or verification URLs are claimed.</div>
      </div>
    </section>
    <CertificateDialog certificate={activeCertificate} onClose={closeDialog} />
  </>;
}
