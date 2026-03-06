import { motion } from "framer-motion";
import { GlowOrb } from "@/components/LightEffects";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { AnimatedSection } from "@/components/AnimatedSection";
import { AnimatedProjectCard } from "@/components/AnimatedProjectCard";

const projects = [
  {
    name: "Gaoksa",
    industry: "Туристические товары",
    task: "Оптовое производство товаров для туризма и активного отдыха. Каталог с акцентом на ассортимент, собственное производство и брендирование.",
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
      { label: "Ассортимент", value: "4", text: "Туртовары, гермопродукция, одежда, комплектующие." },
      { label: "УТП", value: "OEM", text: "Собственное производство и кастомизация." },
    ],
  },
  {
    name: "Светоцентр",
    industry: "Торговля розничная",
    task: "Создать современный интернет-магазин с автоматизацией каталога и синхронизацией заказов.",
    result: "Полностью интегрированный интернет-магазин с 1С.",
    screenshots: ["/images/cases/svetocenter.jpg"],
    tags: ["Интернет-магазин", "1С интеграция"],
  },
  {
    name: "Артмари",
    industry: "Стоматология",
    task: "Разработать сайт, который подчёркивает профессионализм и генерирует онлайн-записи.",
    result: "Рост онлайн-записей на приём.",
    screenshots: ["/images/cases/artmari-stom.jpg"],
    tags: ["Медицина", "Лидогенерация"],
  },
  {
    name: "DIAMARE",
    industry: "Ювелирные изделия",
    task: "Интернет-магазин для розничной и оптовой продажи ювелирных изделий.",
    result: "Запуск розничного и оптового магазина на одном ядре.",
    screenshots: ["/images/cases/diamare.jpg"],
    tags: ["Ювелирка", "E-commerce"],
  },
  {
    name: "Сокруз",
    industry: "Производство мебели",
    task: "Сделать новый сайт для оптовых продаж с удобным администрированием.",
    result: "Аккуратный и лаконичный сайт для оптовых продаж.",
    screenshots: ["/images/cases/sokruz.jpg"],
    tags: ["Мебель", "B2B"],
  },
  {
    name: "КМК-Сервис",
    industry: "Сервисная компания",
    task: "Корпоративный сайт с акцентом на услуги и доверие.",
    result: "Увеличение заявок с сайта.",
    screenshots: ["/images/cases/kmk-servis.jpg"],
    tags: ["Сервис", "Корпоративный сайт"],
  },
  {
    name: "Быстромебель",
    industry: "Мебельная компания",
    task: "Сайт-каталог с удобной структурой и интеграцией с CRM.",
    result: "Рост конверсии и удобная работа с каталогом.",
    screenshots: ["/images/cases/bystromebel.jpg"],
    tags: ["Мебель", "CRM"],
  },
  {
    name: "Костагрупп",
    industry: "Мебельные опоры",
    task: "Сайт-каталог для производства и оптовой продажи металлических мебельных опор.",
    result: "Каталог продукции с удобной навигацией для оптовых клиентов.",
    screenshots: ["/images/cases/kostagrupp.jpg"],
    tags: ["Производство", "Каталог"],
  },
];

const CasesPage = () => {
  return (
    <div className="page-wrapper">
      <SiteHeader variant="subpage" onCtaClick={() => window.dispatchEvent(new CustomEvent("open-modal-form", { detail: { buttonLabel: "Обсудить проект" } }))} />

      <main className="pt-32">
        <section className="section-padding section-relative">
          <GlowOrb color="28 100% 50%" size={800} position="center-right" />
          <div className="section-inner">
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
                onClick={() => window.dispatchEvent(new CustomEvent("open-modal-form", { detail: { buttonLabel: "Обсудить проект" } }))}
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
    </div>
  );
};

export default CasesPage;
