import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlowOrb } from "@/components/LightEffects";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { AnimatedSection } from "@/components/AnimatedSection";
import { AnimatedProjectCard } from "@/components/AnimatedProjectCard";
import BitrixForm from '@/components/BitrixForm';

const projects = [
  {
    name: "LumFer",
    industry: "Производство профильных систем",
    task: "Увеличить конверсию сайта и повысить узнаваемость бренда среди дилеров и монтажников натяжных потолков.",
    result: "Современный сайт с высокой конверсией и удобной навигацией по продукции.",
    url: "lumfer.ru",
    screenshots: ["/images/cases/lumfer.webp"],
    tags: ["Производство", "B2B", "Потолочные системы"],
    tickerItems: ["LumFer", "Профильные системы", "Натяжные потолки", "Освещение", "Дилерская сеть", "Производство"],
    highlightTicker: "Профильные системы",
    metrics: [
      { label: "Направление", value: "B2B", text: "Профильные системы и освещение для потолков." },
      { label: "Задача", value: "↑CR", text: "Увеличить конверсию и привлечь дилеров." },
      { label: "Результат", value: "✓", text: "Рост заявок от дилеров и монтажников." },
    ],
  },
  {
    name: "Артмари",
    industry: "Стоматология",
    task: "Увеличить конверсию в онлайн-запись на приём и повысить доверие к клинике через сайт.",
    result: "Рост онлайн-записей на приём.",
    url: "artmari-stom.ru",
    screenshots: ["/images/cases/artmari-stom.jpg"],
    tags: ["Медицина", "Лидогенерация"],
    tickerItems: ["Артмари", "Стоматология", "Онлайн-запись", "Лидогенерация"],
    highlightTicker: "Стоматология",
    metrics: [
      { label: "Направление", value: "B2C", text: "Стоматологическая клиника." },
      { label: "Задача", value: "↑CR", text: "Увеличить конверсию в онлайн-запись." },
      { label: "Результат", value: "✓", text: "Рост онлайн-записей на приём." },
    ],
  },
  {
    name: "Gaoksa",
    industry: "Туристические товары",
    task: "Увеличить конверсию каталога и органический трафик для оптового производителя товаров для туризма.",
    result: "Каталог с удобной навигацией и ростом органического трафика.",
    url: "gaoksa.ru",
    screenshots: [
      "/images/cases/gaoksa-home.png",
      "/images/cases/gaoksa-catalog.png",
      "/images/cases/gaoksa-about.png",
    ],
    tags: ["Туризм", "E-commerce", "Оптовое производство"],
    tickerItems: ["Gaoksa", "Оптовое производство", "Товары для туризма", "Спасательные жилеты", "Брендирование", "Доставка по России"],
    highlightTicker: "Оптовое производство",
    metrics: [
      { label: "Направление", value: "B2B", text: "Оптовые туристические товары и аксессуары." },
      { label: "Задача", value: "↑CR", text: "Увеличить конверсию каталога и трафик." },
      { label: "Результат", value: "✓", text: "Рост органического трафика и заявок." },
    ],
  },
  {
    name: "Светоцентр",
    industry: "Торговля светотехникой",
    task: "Увеличить конверсию интернет-магазина и автоматизировать обработку заказов через интеграцию с 1С.",
    result: "Полностью интегрированный интернет-магазин с 1С.",
    url: "svetocenter.ru",
    screenshots: ["/images/cases/svetocenter.jpg"],
    tags: ["Интернет-магазин", "1С интеграция"],
    tickerItems: ["Светоцентр", "Светотехника", "Интернет-магазин", "1С интеграция"],
    highlightTicker: "Интернет-магазин",
    metrics: [
      { label: "Направление", value: "B2C", text: "Розничная торговля светотехникой." },
      { label: "Задача", value: "↑CR", text: "Увеличить конверсию и автоматизировать заказы." },
      { label: "Результат", value: "✓", text: "Интеграция с 1С и рост продаж." },
    ],
  },
  {
    name: "DIAMARE",
    industry: "Ювелирные изделия",
    task: "Увеличить конверсию и запустить розничный и оптовый интернет-магазин ювелирных изделий на одном ядре.",
    result: "Запуск розничного и оптового магазина на одном ядре.",
    url: "diamare.ru",
    screenshots: ["/images/cases/diamare.jpg"],
    tags: ["Ювелирка", "E-commerce"],
    tickerItems: ["DIAMARE", "Ювелирные изделия", "E-commerce", "Розница и опт"],
    highlightTicker: "Ювелирные изделия",
    metrics: [
      { label: "Направление", value: "B2B/B2C", text: "Розничная и оптовая продажа ювелирных изделий." },
      { label: "Задача", value: "↑CR", text: "Увеличить конверсию в покупку." },
      { label: "Результат", value: "✓", text: "Единая платформа для розницы и опта." },
    ],
  },
  {
    name: "Сокруз",
    industry: "Производство мебели",
    task: "Увеличить конверсию сайта для оптовых продаж и упростить администрирование каталога.",
    result: "Аккуратный и лаконичный сайт для оптовых продаж.",
    url: "sokruz.ru",
    screenshots: ["/images/cases/sokruz.jpg"],
    tags: ["Мебель", "B2B"],
    tickerItems: ["Сокруз", "Производство мебели", "B2B", "Оптовые продажи"],
    highlightTicker: "Производство мебели",
    metrics: [
      { label: "Направление", value: "B2B", text: "Оптовое производство мебели." },
      { label: "Задача", value: "↑CR", text: "Увеличить конверсию оптовых заявок." },
      { label: "Результат", value: "✓", text: "Рост конверсии и удобное администрирование." },
    ],
  },
  {
    name: "КМК-Сервис",
    industry: "Сервисное обслуживание",
    task: "Увеличить конверсию в заявки и повысить доверие к компании через корпоративный сайт.",
    result: "Увеличение заявок с сайта.",
    url: "kmk-servis.ru",
    screenshots: ["/images/cases/kmk-servis.jpg"],
    tags: ["Сервис", "Корпоративный сайт"],
    tickerItems: ["КМК-Сервис", "Сервисное обслуживание", "Корпоративный сайт"],
    highlightTicker: "Сервисное обслуживание",
    metrics: [
      { label: "Направление", value: "B2B", text: "Сервисная компания." },
      { label: "Задача", value: "↑CR", text: "Увеличить конверсию в заявки." },
      { label: "Результат", value: "✓", text: "Рост заявок и доверия к компании." },
    ],
  },
  {
    name: "Быстромебель",
    industry: "Мебельная компания",
    task: "Увеличить конверсию сайта-каталога и интегрировать с CRM для автоматизации продаж.",
    result: "Рост конверсии и удобная работа с каталогом.",
    url: "xn--90aalb4acnpik1hva.xn--p1ai",
    screenshots: ["/images/cases/bystromebel.jpg"],
    tags: ["Мебель", "CRM"],
    tickerItems: ["Быстромебель", "Мебельная компания", "CRM", "Каталог"],
    highlightTicker: "Мебельная компания",
    metrics: [
      { label: "Направление", value: "B2C", text: "Розничная продажа мебели." },
      { label: "Задача", value: "↑CR", text: "Увеличить конверсию каталога." },
      { label: "Результат", value: "✓", text: "Рост конверсии и интеграция с CRM." },
    ],
  },
];

const CasesPage = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  return (
    <div className="page-wrapper">
      <SiteHeader variant="subpage" />

      <main className="pt-32">
        <section className="section-relative" style={{ padding: "4rem 1rem" }}>
          <GlowOrb color="28 100% 50%" size={800} position="center-right" />
          <div style={{ maxWidth: "1440px", margin: "0 auto" }}>
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Портфолио</span>
              </div>
              <h1 className="heading-lg">
                Наши <span className="gradient-text">проекты</span>
              </h1>
              <p className="text-sub" style={{ marginBottom: "3rem" }}>
                Разработка, продвижение и комплексный digital-маркетинг для компаний разных отраслей.
              </p>
            </AnimatedSection>

            <div className="anim-projects-grid">
              {projects.map((p, i) => (
                <AnimatedProjectCard key={i} index={i} {...p} />
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding section-alt-bg section-relative">
          <GlowOrb color="28 100% 50%" size={600} position="center" />
          <div className="section-inner" style={{ maxWidth: "48rem", textAlign: "center" }}>
            <AnimatedSection>
              <h2 className="heading-lg">Хотите <span className="gradient-text">такой же результат?</span></h2>
              <p className="text-sub" style={{ marginBottom: "2rem", marginLeft: "auto", marginRight: "auto" }}>
                Давайте обсудим ваш проект и найдём лучшее решение.
              </p>
              <motion.button
                onClick={ () => setModalOpen(true) }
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
    </div>
  );
};

export default CasesPage;
