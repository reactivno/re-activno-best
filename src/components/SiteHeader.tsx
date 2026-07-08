import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import logoSvg from "@/assets/logo-reactivno.svg";
import BitrixForm from './BitrixForm';

interface BurgerLink {
  to: string;
  label: string;
  letter: string;
  sub?: boolean;
}

const burgerLinks: BurgerLink[] = [
  { to: "/seo", label: "Поисковая оптимизация (SEO)", letter: "S" },
  { to: "/seo/water-treatment", label: "SEO для водоочистки", letter: "В", sub: true },
  { to: "/context", label: "Контекстная реклама", letter: "К" },
  { to: "/development", label: "Разработка сайтов", letter: "Р" },
  { to: "/cases", label: "Портфолио", letter: "П" },
  { to: "/articles", label: "Статьи и блог", letter: "С" },
];

interface NavAnchor {
  href: string;
  label: string;
}

interface SiteHeaderProps {
  /** Anchor nav links (scroll-based). If omitted, no center nav is shown. */
  navLinks?: NavAnchor[];
  /** Called when "Обсудить проект" button is clicked */
  onCtaClick?: () => void;
  /** Whether to use the branded seo-header style */
  variant?: "default" | "seo" | "subpage";
}

const TelegramIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0h-.056zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
  </svg>
);

const MaxIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="20" cy="20" r="20" fill="currentColor" />
    <path d="M11 27V13h3.2l4.3 8.1h.2l4.3-8.1H26v14h-3v-8.6h-.2l-3.6 6.7h-1.4l-3.6-6.7H14V27h-3z" fill="#0B1737" />
  </svg>
);

const MAX_URL = "https://max.ru/u/f9LHodD0cOJb0KkRi0EEVFmUMrYAgYQLqb_5jP3x0uOwbNX6Cspg_RO1UR8";

export default function SiteHeader({ navLinks, variant = "default" }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // For seo variant, use existing seo-header classes
  if (variant === "seo") {
    return (
      <>
        <header className={`seo-header ${scrolled ? "seo-header--scrolled" : ""}`}>
          <div className="seo-header-inner">
            <div className="header-left">
              <div className="burger-wrapper" ref={menuRef}>
                <button className="burger-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Меню разделов">
                  <span className={`burger-line ${menuOpen ? "burger-line--open" : ""}`} />
                  <span className={`burger-line ${menuOpen ? "burger-line--open" : ""}`} />
                  <span className={`burger-line ${menuOpen ? "burger-line--open" : ""}`} />
                </button>
                <AnimatePresence>
                  {menuOpen && (
                    <motion.div
                      className="burger-dropdown burger-dropdown--left"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      <button className="burger-close" onClick={() => setMenuOpen(false)} aria-label="Закрыть меню">✕</button>
                      {burgerLinks.map((link) => (
                        <Link key={link.to} to={link.to} className={`burger-dropdown-link${link.sub ? ' burger-dropdown-link--sub' : ''}`} onClick={() => setMenuOpen(false)}>
                          <span className="burger-link-icon">{link.letter}</span>
                          <span>{link.label}</span>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <Link to="/" className="seo-header-logo">
                <img src={logoSvg} alt="Re:activno" className="header-logo-img" />
              </Link>
            </div>
            {navLinks && (
              <nav className="seo-header-nav">
                {navLinks.map(n => (
                  <button key={n.href} onClick={() => {
                    const el = document.getElementById(n.href.replace("#", ""));
                    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                  }} className="seo-header-nav-link">{n.label}</button>
                ))}
              </nav>
            )}
            <div className="seo-header-actions">
              <a href="https://t.me/Reactivno_am" target="_blank" rel="noopener noreferrer" className="header-tg-icon" aria-label="Telegram">
                <TelegramIcon size={40} />
              </a>
              <a href={MAX_URL} target="_blank" rel="noopener noreferrer" className="header-tg-icon" aria-label="MAX">
                <MaxIcon size={40} />
              </a>
              <button onClick={ () => setModalOpen(true) } className="btn-primary seo-btn-sm">Обсудить проект</button>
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
                <BitrixForm src="https://cdn-ru.bitrix24.ru/b2952919/crm/form/loader_150.js" data="inline/150/phobwd"/>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </>
    );
  }

  // For subpage variant (Context, Development, Cases)
  if (variant === "subpage") {
    return (
      <>
      <header className={`site-header ${scrolled ? "site-header--scrolled" : "site-header--transparent"}`}>
        <div className="header-inner">
          <div className="header-left">
            <div className="burger-wrapper" ref={menuRef}>
              <button className="burger-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Меню разделов">
                <span className={`burger-line ${menuOpen ? "burger-line--open" : ""}`} />
                <span className={`burger-line ${menuOpen ? "burger-line--open" : ""}`} />
                <span className={`burger-line ${menuOpen ? "burger-line--open" : ""}`} />
              </button>
              <AnimatePresence>
                {menuOpen && (
                  <motion.div
                    className="burger-dropdown burger-dropdown--left"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <button className="burger-close" onClick={() => setMenuOpen(false)} aria-label="Закрыть меню">✕</button>
                    {burgerLinks.map((link) => (
                      <Link key={link.to} to={link.to} className={`burger-dropdown-link${link.sub ? ' burger-dropdown-link--sub' : ''}`} onClick={() => setMenuOpen(false)}>
                        <span className="burger-link-icon">{link.letter}</span>
                        <span>{link.label}</span>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <Link to="/" className="header-logo"><img src={logoSvg} alt="Re:activno" className="header-logo-img" /></Link>
          </div>
          <div className="header-actions">
            <a href="https://t.me/+79630986135" target="_blank" rel="noopener noreferrer" className="header-tg-icon" aria-label="Telegram">
              <TelegramIcon size={40} />
            </a>
            <a href={MAX_URL} target="_blank" rel="noopener noreferrer" className="header-tg-icon" aria-label="MAX">
              <MaxIcon size={40} />
            </a>
            <button onClick={ () => setModalOpen(true) } className="header-cta">Обсудить проект</button>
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
              <BitrixForm src="https://cdn-ru.bitrix24.ru/b2952919/crm/form/loader_150.js" data="inline/150/phobwd"/>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      </>
    );
  }

  // Default variant (Index page) — not used directly, Index has its own header
  return null;
}
