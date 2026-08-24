import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatedSection } from "../AnimatedSection";
import { GlowOrb } from "../LightEffects";

const seoCases = [
  {
    context: "Производитель персональных видеорегистраторов",
    task: "Выйти на 1 место по ВЧ-запросам и обогнать ключевого конкурента.",
    actions: ["Исправили 244 грубые технические ошибки", "Оптимизировали метатеги и контент", "Разместили 135 ссылок"],
    result: "Органический трафик вырос на 120%, заявки из SEO — на 82%.",
    metrics: { before: "1 529 визитов, 33 заявки", after: "3 370 визитов, 60 заявок" },
  },
  {
    context: "Корпоративный мерч и бизнес-подарки",
    task: "Остановить спад SEO-трафика, увеличить заявки минимум на 30%.",
    actions: ["Провели техническую оптимизацию", "Оптимизировали метатеги для 30 страниц", "Усилили ссылочную массу"],
    result: "Трафик вырос на 26%, заявки — на 28%, +39 запросов в ТОП-3.",
    metrics: { before: "20 837 визитов, 232 заявки", after: "26 400 визитов, 298 заявок" },
  },
  {
    context: "Запчасти для сельскохозяйственной техники",
    task: "Построить стабильный поток заявок из органического поиска.",
    actions: ["Сформировали ссылочную массу", "Очистили индекс от дублей", "Разработали скрипт для Яндекс.Товаров"],
    result: "Рост трафика в 18,7 раз, заявки выросли в 25 раз.",
    metrics: { before: "193 визита, 6 заявок", after: "3 612 визитов, 150 заявок" },
  },
];

const contextCases = [
  {
    context: "Производитель промышленных видеорегистраторов",
    task: "Увеличить количество заявок с 1 до 838 в год.",
    actions: ["Разделили аудиторию на сегменты", "Запустили поисковые кампании под B2B", "Настроили ретаргетинг и РСЯ"],
    result: "Заявки выросли в 838 раз, стоимость лида снизилась в 4 раза.",
    metrics: { before: "1 заявка, CPL — 6 901 ₽", after: "838 заявок, CPL — 1 745 ₽" },
  },
  {
    context: "Ремонт и приемка квартир в Пензе",
    task: "Увеличить заявки в 4,6 раза и снизить стоимость лида.",
    actions: ["Перестроили структуру рекламы", "Создали отдельные посадочные", "Настроили аналитику и автостратегии"],
    result: "Заявки выросли в 4,6 раза, CPL снизился на 77%.",
    metrics: { before: "106 заявок, CPL — 2 766 ₽", after: "491 заявка, CPL — 642 ₽" },
  },
  {
    context: "Производство мебельных опор и каркасов",
    task: "Получить B2B-заявки из контекстной рекламы с нуля.",
    actions: ["Разработали структуру сайта", "Собрали семантику под B2B-запросы", "Запустили поисковые кампании и РСЯ"],
    result: "Контекстная реклама стала стабильным источником оптовых заказов.",
    metrics: { before: "0 заявок из рекламы", after: "164 B2B-заявки, CPL — 1 286 ₽" },
  },
];

type CaseType = typeof seoCases[0];

function CaseCard({ c, index, tag }: { c: CaseType; index: number; tag: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="glass-card case-card case-carousel-card"
      style={{ position: "relative" }}
    >
      <div className="case-service-badge">{tag}</div>
      <div className="card-padding">
        <div className="case-header">
          <span className="case-label">Кейс {index + 1}</span>
          <div className="case-divider" />
        </div>
        <h3 className="case-title">{c.context}</h3>
        <p className="case-task">{c.task}</p>
        <div style={{ marginBottom: "1.25rem" }}>
          <p className="case-block-label" style={{ marginBottom: "0.5rem" }}>Что сделали:</p>
          <ul className="case-actions-list">
            {c.actions.map((a, i) => (
              <li key={i} className="case-action">
                <span className="case-action-arrow">→</span>
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="metrics-grid">
          <div className="metric-before">
            <p className="metric-label metric-label-before">Было</p>
            <p className="metric-value">{c.metrics.before}</p>
          </div>
          <div className="metric-after">
            <p className="metric-label metric-label-after">Стало</p>
            <p className="metric-value">{c.metrics.after}</p>
          </div>
        </div>
        <div className="case-result-box">
          <p className="case-block-label">Результат:</p>
          <p className="case-result-text">{c.result}</p>
        </div>
      </div>
    </motion.div>
  );
}

const NavArrows = ({ onLeft, onRight }: { onLeft: () => void; onRight: () => void }) => (
  <div className="cases-nav-arrows">
    <button className="cases-arrow" onClick={onLeft} aria-label="Назад">←</button>
    <button className="cases-arrow" onClick={onRight} aria-label="Вперёд">→</button>
  </div>
);

/* ─── Development project card (LumFer style) ─── */
function DevProjectCard() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7 }}
      className="dev-hero-project-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="dev-hero-project-bg">
        <motion.img
          src="/images/cases/china-cargo.jpg"
          alt="Карго-Групп — доставка грузов из Китая"
          animate={{ scale: hovered ? 1.08 : 1, filter: hovered ? "brightness(0.15)" : "brightness(0.3)" }}
          transition={{ duration: 0.5 }}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>
      <div className="dev-hero-project-overlay">
        <div className="dev-hero-project-badge">Разработка сайтов</div>
        <motion.div
          className="dev-hero-project-content"
          animate={{ opacity: hovered ? 0 : 1 }}
          transition={{ duration: 0.3 }}
        >
          <h3 className="dev-hero-project-title">Карго-Групп</h3>
        </motion.div>
        <motion.div
          className="dev-hero-project-cta-wrap"
          animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.8 }}
          transition={{ duration: 0.3 }}
        >
          <div className="dev-project-cta-sphere">
            <span>Подробнее</span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

const CasesSection = () => {
  const seoTrackRef = useRef<HTMLDivElement>(null);
  const ctxTrackRef = useRef<HTMLDivElement>(null);

  const scroll = (ref: React.RefObject<HTMLDivElement>, dir: "left" | "right") => {
    const el = ref.current;
    if (!el) return;
    const cardWidth = el.querySelector(".case-carousel-card")?.clientWidth || el.clientWidth * 0.3;
    const step = cardWidth + 24;
    if (dir === "right") {
      if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 20) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: step, behavior: "smooth" });
      }
    } else {
      if (el.scrollLeft < 20) {
        el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
      } else {
        el.scrollBy({ left: -step, behavior: "smooth" });
      }
    }
  };

  return (
    <section id="cases" className="section-padding section-alt-bg section-relative">
      <GlowOrb color="28 100% 50%" size={500} position="top-left" />
      <div className="section-inner">
        <AnimatedSection>
          <div className="section-label">
            <div className="section-label-line" />
            <span className="section-label-text">Кейсы</span>
          </div>
        </AnimatedSection>
        <AnimatedSection>
          <h2 className="heading-lg">Как это работает <span className="gradient-text">на практике</span></h2>
        </AnimatedSection>

        {/* SEO Cases */}
        <AnimatedSection>
          <div className="cases-header-row" style={{ marginTop: "2.5rem" }}>
            <h3 className="heading-md" style={{ fontSize: "1.35rem", opacity: 0.9 }}>Поисковая оптимизация (SEO)</h3>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <Link to="/seo" className="btn-primary" style={{ fontSize: "0.85rem", padding: "0.5rem 1.2rem" }}>Все кейсы →</Link>
              <NavArrows onLeft={() => scroll(seoTrackRef, "left")} onRight={() => scroll(seoTrackRef, "right")} />
            </div>
          </div>
        </AnimatedSection>
        <div className="cases-carousel-track" ref={seoTrackRef}>
          {seoCases.map((c, i) => (
            <CaseCard key={i} c={c} index={i} tag="Поисковая оптимизация (SEO)" />
          ))}
        </div>

        {/* Context Cases */}
        <AnimatedSection>
          <div className="cases-header-row" style={{ marginTop: "3rem" }}>
            <h3 className="heading-md" style={{ fontSize: "1.35rem", opacity: 0.9 }}>Контекстная реклама</h3>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <Link to="/context" className="btn-primary" style={{ fontSize: "0.85rem", padding: "0.5rem 1.2rem" }}>Все кейсы →</Link>
              <NavArrows onLeft={() => scroll(ctxTrackRef, "left")} onRight={() => scroll(ctxTrackRef, "right")} />
            </div>
          </div>
        </AnimatedSection>
        <div className="cases-carousel-track" ref={ctxTrackRef}>
          {contextCases.map((c, i) => (
            <CaseCard key={i} c={c} index={i} tag="Контекст" />
          ))}
        </div>

        {/* Development project */}
        <AnimatedSection>
          <h3 className="heading-md" style={{ fontSize: "1.35rem", opacity: 0.9, marginTop: "3rem", marginBottom: "1.5rem" }}>Разработка сайтов</h3>
        </AnimatedSection>
        <DevProjectCard />

        {/* CTA button */}
        <AnimatedSection>
          <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
            <Link to="/cases" className="btn-primary" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
              Смотреть все проекты <span className="animate-bounce-arrow">→</span>
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default CasesSection;
