import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import logoSvg from "@/assets/logo-reactivno.svg";
import { openBitrix24Form } from "@/lib/bitrix24";
import HeroSection from "@/components/sections/HeroSection";
import ProblemsSection from "@/components/sections/ProblemsSection";
import WhyNotGrowingSection from "@/components/sections/WhyNotGrowingSection";
import HowItWorksSection from "@/components/sections/HowItWorksSection";
import ForWhomSection from "@/components/sections/ForWhomSection";
import CasesSection from "@/components/sections/CasesSection";
import TrustSection from "@/components/sections/TrustSection";
import TeamSection from "@/components/sections/TeamSection";
import CtaSection from "@/components/sections/CtaSection";

const navLinks = [
  { href: "#problems", label: "Проблемы" },
  { href: "#approach", label: "Подход" },
  { href: "#cases", label: "Кейсы" },
  { href: "#team", label: "Команда" },
  { href: "#cta", label: "Контакты" },
];

const burgerLinks = [
  { to: "/seo", label: "Поисковая оптимизация (SEO)", letter: "S" },
  { to: "/context", label: "Контекстная реклама", letter: "К" },
  { to: "/development", label: "Разработка сайтов", letter: "Р" },
  { to: "/cases", label: "Портфолио", letter: "П" },
];

const Index = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalButtonLabel, setModalButtonLabel] = useState("Обсудить проект");
  const [formData, setFormData] = useState({ name: "", contact: "", niche: "" });
  const menuRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        setModalOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  useEffect(() => {
    if (modalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [modalOpen]);

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      setModalButtonLabel(detail.buttonLabel || "Обсудить проект");
      setModalOpen(true);
    };
    window.addEventListener("open-modal-form", handler);
    return () => window.removeEventListener("open-modal-form", handler);
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Спасибо! Мы свяжемся с вами в ближайшее время.");
    setModalOpen(false);
    setFormData({ name: "", contact: "", niche: "" });
  };

  return (
    <div className="page-wrapper">
      <header className={`site-header ${scrolled ? "site-header--scrolled" : "site-header--transparent"}`}>
        <div className="header-inner">
          <div className="header-left">
            <div className="burger-wrapper" ref={menuRef}>
              <button className="burger-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Меню разделов">
                <span className={`burger-line ${menuOpen ? "burger-line--open" : ""}`} />
                <span className={`burger-line ${menuOpen ? "burger-line--open" : ""}`} />
                <span className={`burger-line ${menuOpen ? "burger-line--open" : ""}`} />
              </button>
              {menuOpen && (
                <div className="burger-dropdown burger-dropdown--left">
                  <button className="burger-close" onClick={() => setMenuOpen(false)} aria-label="Закрыть меню">✕</button>
                  {burgerLinks.map((link) => (
                    <Link key={link.to} to={link.to} className="burger-dropdown-link" onClick={() => setMenuOpen(false)}>
                      <span className="burger-link-icon">{link.letter}</span>
                      <span>{link.label}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <a href="#hero" className="header-logo"><img src={logoSvg} alt="Re:activno" className="header-logo-img" /></a>
          </div>
          <nav className="header-nav">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>{link.label}</a>
            ))}
          </nav>
          <div className="header-actions">
            <a href="https://t.me/+79630986135" target="_blank" rel="noopener noreferrer" className="header-tg-icon" aria-label="Telegram">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
            </a>
            <a href="https://max.ru/u/f9LHodD0cOJb0KkRi0EEVFmUMrYAgYQLqb_5jP3x0uOwbNX6Cspg_RO1UR8" target="_blank" rel="noopener noreferrer" className="header-tg-icon" aria-label="Max">
              <svg width="40" height="40" viewBox="0 0 720 720" fill="currentColor"><path d="M350.4,9.6C141.8,20.5,4.1,184.1,12.8,390.4c3.8,90.3,40.1,168,48.7,253.7,2.2,22.2-4.2,49.6,21.4,59.3,31.5,11.9,79.8-8.1,106.2-26.4,9-6.1,17.6-13.2,24.2-22,27.3,18.1,53.2,35.6,85.7,43.4,143.1,34.3,299.9-44.2,369.6-170.3C799.6,291.2,622.5-4.6,350.4,9.6h0ZM269.4,504c-11.3,8.8-22.2,20.8-34.7,27.7-18.1,9.7-23.7-.4-30.5-16.4-21.4-50.9-24-137.6-11.5-190.9,16.8-72.5,72.9-136.3,150-143.1,78-6.9,150.4,32.7,183.1,104.2,72.4,159.1-112.9,316.2-256.4,218.6h0Z"/></svg>
            </a>
            <button onClick={() => openBitrix24Form()} className="header-cta">Обсудить проект</button>
          </div>
        </div>
      </header>

      {/* Modal form */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <motion.div
              ref={modalRef}
              className="modal-card"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25 }}
            >
              <button className="modal-close" onClick={() => setModalOpen(false)} aria-label="Закрыть">✕</button>
              <h3 className="modal-heading">Обсудить <span className="gradient-text">ваш проект</span></h3>
              <p className="modal-subtitle">Покажем, где теряются деньги и что реально окупится.</p>
              <div className="cta-checklist modal-checklist">
                {["Найдём главное ограничение роста", "Оценим канал по экономике", "Предложим сценарий масштабирования"].map((item, i) => (
                  <div key={i} className="cta-check-item">
                    <svg viewBox="0 0 24 24" fill="none" className="cta-check-svg"><circle cx="12" cy="12" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.3"/><path d="M8 12L11 15L16 9" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    <span className="cta-check-text">{item}</span>
                  </div>
                ))}
              </div>
              <form onSubmit={handleFormSubmit} className="form-stack">
                <input type="text" placeholder="Ваше имя" value={formData.name} onChange={(e) => setFormData(p => ({ ...p, name: e.target.value }))} className="form-input" required />
                <input type="text" placeholder="Телефон или Telegram" value={formData.contact} onChange={(e) => setFormData(p => ({ ...p, contact: e.target.value }))} className="form-input" required />
                <input type="text" placeholder="Сайт или ниша" value={formData.niche} onChange={(e) => setFormData(p => ({ ...p, niche: e.target.value }))} className="form-input" />
                <button type="submit" className="btn-primary btn-primary-full">{modalButtonLabel} <span className="animate-bounce-arrow">→</span></button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <HeroSection />
      <ProblemsSection />
      <WhyNotGrowingSection />
      <HowItWorksSection />
      <ForWhomSection />
      <CasesSection />
      <TrustSection />
      <TeamSection />
      <CtaSection />

      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <p className="footer-copy">© 2026 Re:activno. Digital-продвижение, которое окупается.</p>
            <p className="footer-address">г. Пенза, ул. Красная, 9</p>
            <div className="footer-contacts">
              <a href="tel:+78412461415" className="footer-contact-link">+7 (841) 246-14-15</a>
              <a href="mailto:info@re-activno.ru" className="footer-contact-link">info@re-activno.ru</a>
            </div>
          </div>
          <div className="footer-links">
            <Link to="/seo" className="footer-link">SEO</Link>
            <Link to="/context" className="footer-link">Контекст</Link>
            <Link to="/development" className="footer-link">Разработка</Link>
            <Link to="/cases" className="footer-link">Проекты</Link>
            <a href="https://t.me/+79630986135" target="_blank" rel="noopener noreferrer" className="footer-tg-btn" aria-label="Telegram">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
            </a>
            <a href="https://max.ru/u/f9LHodD0cOJb0KkRi0EEVFmUMrYAgYQLqb_5jP3x0uOwbNX6Cspg_RO1UR8" target="_blank" rel="noopener noreferrer" className="footer-tg-btn" aria-label="Max">
              <svg width="40" height="40" viewBox="0 0 720 720" fill="currentColor"><path d="M350.4,9.6C141.8,20.5,4.1,184.1,12.8,390.4c3.8,90.3,40.1,168,48.7,253.7,2.2,22.2-4.2,49.6,21.4,59.3,31.5,11.9,79.8-8.1,106.2-26.4,9-6.1,17.6-13.2,24.2-22,27.3,18.1,53.2,35.6,85.7,43.4,143.1,34.3,299.9-44.2,369.6-170.3C799.6,291.2,622.5-4.6,350.4,9.6h0ZM269.4,504c-11.3,8.8-22.2,20.8-34.7,27.7-18.1,9.7-23.7-.4-30.5-16.4-21.4-50.9-24-137.6-11.5-190.9,16.8-72.5,72.9-136.3,150-143.1,78-6.9,150.4,32.7,183.1,104.2,72.4,159.1-112.9,316.2-256.4,218.6h0Z"/></svg>
            </a>
            <button onClick={() => openBitrix24Form()} className="footer-cta" type="button">Обсудить проект →</button>
          </div>
        </div>
      </footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "Re:activno",
        url: "https://scale-logic-flow.lovable.app",
        description: "Digital-агентство: контекстная реклама, SEO, разработка сайтов. Управляемый маркетинг с окупаемостью.",
        address: { "@type": "PostalAddress", streetAddress: "ул. Красная, 9", addressLocality: "Пенза", addressCountry: "RU" },
        email: "info@re-activno.ru",
        telephone: "+78412461415",
        founder: { "@type": "Person", name: "Дарья Дяпина", jobTitle: "Руководитель" },
        sameAs: ["https://vk.com/reactivno", "https://t.me/reactivno_bot"],
      }) }} />
    </div>
  );
};

export default Index;
