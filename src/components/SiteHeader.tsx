import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
const logoSvg = "/images/logo-reactivno.svg";
import BitrixForm from './BitrixForm';

interface BurgerLink {
  to: string;
  label: string;
  letter: string;
  sub?: boolean;
}

const burgerLinks: BurgerLink[] = [
  { to: "/seo", label: "Поисковая оптимизация (SEO)", letter: "S" },
  { to: "/seo/water-treatment", label: "Поисковая оптимизация (SEO) для компаний по водоочистке", letter: "В", sub: true },
  { to: "/seo/agro-machinery", label: "Поисковая оптимизация (SEO) для производителей сельскохозяйственной техники и запчастей", letter: "А", sub: true },
  { to: "/seo/china-delivery", label: "Поисковая оптимизация (SEO) для компаний по доставке грузов из Китая", letter: "Д", sub: true },
  { to: "/seo/certification-centers", label: "Поисковая оптимизация (SEO) для сертификационных центров", letter: "Ц", sub: true },
  { to: "/context", label: "Контекстная реклама", letter: "К" },
  { to: "/context/landscape-design", label: "Контекстная реклама для компаний по ландшафтному дизайну", letter: "Л", sub: true },
  { to: "/development", label: "Разработка сайтов", letter: "Р" },
  { to: "/site-support", label: "Техническое сопровождение и обслуживание сайтов", letter: "Т" },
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
  <svg width={size} height={size} viewBox="0 0 720 720" fill="currentColor" aria-hidden="true">
    <path d="M350.4,9.6C141.8,20.5,4.1,184.1,12.8,390.4c3.8,90.3,40.1,168,48.7,253.7,2.2,22.2-4.2,49.6,21.4,59.3,31.5,11.9,79.8-8.1,106.2-26.4,9-6.1,17.6-13.2,24.2-22,27.3,18.1,53.2,35.6,85.7,43.4,143.1,34.3,299.9-44.2,369.6-170.3C799.6,291.2,622.5-4.6,350.4,9.6h0ZM269.4,504c-11.3,8.8-22.2,20.8-34.7,27.7-18.1,9.7-23.7-.4-30.5-16.4-21.4-50.9-24-137.6-11.5-190.9,16.8-72.5,72.9-136.3,150-143.1,78-6.9,150.4,32.7,183.1,104.2,72.4,159.1-112.9,316.2-256.4,218.6h0Z" />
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
              <a href="https://telegram.me/By_Dyapina" target="_blank" rel="noopener noreferrer" className="header-tg-icon" aria-label="Telegram">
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
            <a href="https://telegram.me/By_Dyapina" target="_blank" rel="noopener noreferrer" className="header-tg-icon" aria-label="Telegram">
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
