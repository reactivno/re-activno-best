import { useEffect, useState, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { AnimatedSection } from "@/components/AnimatedSection";
import { GlowOrb } from "@/components/LightEffects";
import BitrixForm from "@/components/BitrixForm";
import { portfolioProjects as projects, type PortfolioProject as Project } from "@/data/portfolioProjects";
import { seoCases, contextCases, type CaseCategory, type MarketingCase } from "@/data/marketingCases";
import "./ContextProjectCasePage.css";

type FilterValue = "all" | CaseCategory;
type UnifiedCase =
  | { kind: "development"; key: string; data: Project }
  | { kind: "marketing"; key: string; data: MarketingCase };

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "Все кейсы" },
  { value: "development", label: "Кейсы Разработка сайтов" },
  { value: "seo", label: "Кейсы Поисковое продвижение SEO" },
  { value: "context", label: "Кейсы Контекстная реклама" },
];

const INITIAL_VISIBLE = 3;

function parseCategory(param: string | null): FilterValue {
  if (param === "development" || param === "seo" || param === "context") return param;
  return "all";
}

const ALL_CASES: UnifiedCase[] = [
  ...projects.map((p, i) => ({ kind: "development" as const, key: `dev-${i}-${p.name}`, data: p })),
  ...seoCases.map((c) => ({ kind: "marketing" as const, key: c.id, data: c })),
  ...contextCases.map((c) => ({ kind: "marketing" as const, key: c.id, data: c })),
];

function CaseFullScreen({ item, index }: { item: UnifiedCase; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const p = item.data;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.15, 1.05, 1.15]);
  const textY = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);

  return (
    <section
      ref={ref}
      className={`case-fullscreen${item.kind === "marketing" && item.data.cardMetrics ? " case-fullscreen-project" : ""}`}
      style={{ ["--case-accent" as string]: p.accent }}
    >
      <motion.div className="case-fs-bg" style={{ y, scale }}>
        <img src={p.image} alt={p.name} loading={index === 0 ? "eager" : "lazy"} />
      </motion.div>
      <div className="case-fs-overlay" />
      <div className="case-fs-grain" />

      <motion.div className="case-fs-content" style={{ y: textY }}>
        <div className="case-fs-inner">
          <motion.div
            initial={item.kind === "marketing" && item.data.cardMetrics ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-150px" }}
            transition={{ duration: 0.7 }}
            className="case-fs-direction"
          >
            <span className="case-fs-num">{String(index + 1).padStart(2, "0")}</span>
            <span className="case-fs-direction-text">{p.direction}</span>
          </motion.div>

          <motion.h2
            initial={item.kind === "marketing" && item.data.cardMetrics ? false : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-150px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="case-fs-title"
          >
            {p.name}
          </motion.h2>

          <motion.p
            initial={item.kind === "marketing" && item.data.cardMetrics ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-150px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="case-fs-task"
          >
            {p.task}
          </motion.p>

          <motion.div
            initial={item.kind === "marketing" && item.data.cardMetrics ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-150px" }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="case-fs-meta"
          >
            {item.kind === "development" ? (
              <>
                <div className="case-fs-meta-item">
                  <span className="case-fs-meta-label">CMS</span>
                  <span className="case-fs-meta-value">{item.data.cms}</span>
                </div>
                <div className="case-fs-meta-item">
                  <span className="case-fs-meta-label">Формат</span>
                  <span className="case-fs-meta-value">{item.data.design}, {item.data.niche}</span>
                </div>
                {item.data.nuances && (
                  <div className="case-fs-meta-item">
                    <span className="case-fs-meta-label">Нюансы разработки</span>
                    <span className="case-fs-meta-value">{item.data.nuances}</span>
                  </div>
                )}
              </>
            ) : item.data.cardMetrics ? (
              item.data.cardMetrics.map((metric) => (
                <div className="case-fs-meta-item" key={metric.label}>
                  <span className="case-fs-meta-label">{metric.label}</span>
                  <span className="case-fs-meta-value">{metric.value}</span>
                </div>
              ))
            ) : (
              <>
                <div className="case-fs-meta-item">
                  <span className="case-fs-meta-label">До</span>
                  <span className="case-fs-meta-value">{item.data.before}</span>
                </div>
                <div className="case-fs-meta-item">
                  <span className="case-fs-meta-label">После</span>
                  <span className="case-fs-meta-value">{item.data.after}</span>
                </div>
                <div className="case-fs-meta-item">
                  <span className="case-fs-meta-label">Результат</span>
                  <span className="case-fs-meta-value">{item.data.result}</span>
                </div>
              </>
            )}
          </motion.div>

          {item.kind === "development" ? (
            <motion.a
              href={`https://${item.data.url}`}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-150px" }}
              transition={{ duration: 0.5, delay: 0.4 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="case-fs-arrow"
              aria-label={`Открыть ${item.data.url}`}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.a>
          ) : item.data.route ? (
            <Link to={item.data.route} className="case-fs-arrow" aria-label={`${item.data.cardMetrics ? "Подробнее о кейсе" : "Подробнее о направлении"} ${item.data.name}`}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          ) : null}
        </div>
      </motion.div>
    </section>
  );
}

const CasesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = parseCategory(searchParams.get("category"));
  const [showAll, setShowAll] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setShowAll(false);
  }, [activeCategory]);

  const filteredCases = ALL_CASES.filter((item) => {
    if (activeCategory === "all") return true;
    if (activeCategory === "development") return item.kind === "development";
    return item.kind === "marketing" && item.data.category === activeCategory;
  });

  const visibleCases = showAll ? filteredCases : filteredCases.slice(0, INITIAL_VISIBLE);

  const selectCategory = (value: FilterValue) => {
    setShowAll(false);
    if (value === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ category: value });
    }
  };

  return (
    <div className="page-wrapper">
      <SiteHeader variant="subpage" />

      <main>
        {/* Hero intro */}
        <section className="section-relative site-hero" style={{ padding: "10rem 1rem 4rem" }}>
          <GlowOrb color="28 100% 50%" size={800} position="center-right" />
          <div style={{ maxWidth: "1440px", margin: "0 auto" }}>
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Кейсы</span>
              </div>
              <h1 className="heading-lg">
                Наши <span className="gradient-text">кейсы</span>
              </h1>
              <p className="text-sub" style={{ maxWidth: "640px" }}>
                Разработка, продвижение и комплексный digital-маркетинг для компаний разных отраслей.
              </p>
              <div className="cases-filter-bar" role="tablist" aria-label="Категории кейсов">
                {FILTERS.map((f) => (
                  <button
                    key={f.value}
                    type="button"
                    role="tab"
                    aria-selected={activeCategory === f.value}
                    data-active={activeCategory === f.value}
                    className="cases-filter-btn"
                    onClick={() => selectCategory(f.value)}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* Fullscreen cases */}
        <div className="case-fs-stack">
          {visibleCases.map((item, i) => (
            <CaseFullScreen key={item.key} item={item} index={i} />
          ))}
        </div>

        {!showAll && filteredCases.length > INITIAL_VISIBLE && (
          <div className="cases-show-all-wrap">
            <button
              type="button"
              className="btn-primary"
              onClick={() => setShowAll(true)}
            >
              Смотреть все
            </button>
          </div>
        )}

        {/* CTA */}
        <section className="section-padding section-alt-bg section-relative">
          <GlowOrb color="28 100% 50%" size={600} position="center" />
          <div className="section-inner" style={{ maxWidth: "48rem", textAlign: "center" }}>
            <AnimatedSection>
              <h2 className="heading-lg">
                Хотите <span className="gradient-text">такой же результат?</span>
              </h2>
              <p className="text-sub" style={{ marginBottom: "2rem", marginLeft: "auto", marginRight: "auto" }}>
                Давайте обсудим ваш проект и найдём лучшее решение.
              </p>
              <motion.button
                onClick={() => setModalOpen(true)}
                className="btn-primary"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                Обсудить проект <span className="animate-bounce-arrow">→</span>
              </motion.button>
            </AnimatedSection>
          </div>
        </section>
      </main>

      <SiteFooter />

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
              <BitrixForm src="https://cdn-ru.bitrix24.ru/b2952919/crm/form/loader_150.js" data="inline/150/phobwd" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CasesPage;
