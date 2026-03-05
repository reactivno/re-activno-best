import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GlowOrb } from "@/components/LightEffects";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { AnimatedSection } from "@/components/AnimatedSection";

const projects = [
  {
    name: "Светоцентр",
    industry: "Торговля розничная",
    task: "Создать современный интернет-магазин с автоматизацией каталога и синхронизацией заказов.",
    result: "Полностью интегрированный интернет-магазин с 1С.",
    image: "/images/cases/svetocenter.jpg",
  },
  {
    name: "Артмари",
    industry: "Медицина, стоматология",
    task: "Разработать сайт, который подчёркивает профессионализм и генерирует онлайн-записи.",
    result: "Рост онлайн-записей на приём.",
    image: "/images/cases/artmari-stom.jpg",
  },
  {
    name: "DIAMARE",
    industry: "Ювелирные изделия",
    task: "Интернет-магазин для розничной и оптовой продажи ювелирных изделий.",
    result: "Запуск розничного и оптового магазина на одном ядре.",
    image: "/images/cases/diamare.jpg",
  },
  {
    name: "Сокруз",
    industry: "Производство мебели",
    task: "Сделать новый сайт для оптовых продаж с удобным администрированием.",
    result: "Аккуратный и лаконичный сайт для оптовых продаж.",
    image: "/images/cases/sokruz.jpg",
  },
  {
    name: "Gaoksa",
    industry: "Туристические товары",
    task: "Сайт-каталог производителя туристических товаров с SEO-оптимизацией.",
    result: "Каталог с удобной навигацией и ростом органического трафика.",
    image: "/images/cases/gaoksa.jpg",
  },
  {
    name: "КМК-Сервис",
    industry: "Сервисная компания",
    task: "Корпоративный сайт с акцентом на услуги и доверие.",
    result: "Увеличение заявок с сайта.",
    image: "/images/cases/kmk-servis.jpg",
  },
  {
    name: "Быстромебель",
    industry: "Мебельная компания",
    task: "Сайт-каталог с удобной структурой и интеграцией с CRM.",
    result: "Рост конверсии и удобная работа с каталогом.",
    image: "/images/cases/bystromebel.jpg",
  },
  {
    name: "Костагрупп",
    industry: "Мебельные опоры",
    task: "Сайт-каталог для производства и оптовой продажи металлических мебельных опор.",
    result: "Каталог продукции с удобной навигацией для оптовых клиентов.",
    image: "/images/cases/kostagrupp.jpg",
  },
];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="dev-project-card"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div className="dev-project-image-wrap">
          <motion.img
            src={project.image}
            alt={project.name}
            loading="lazy"
            animate={{ scale: hovered ? 1.05 : 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="dev-project-image"
          />
          <motion.div
            className="dev-project-overlay"
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="dev-project-overlay-content">
              <span className="dev-project-tag">{project.industry}</span>
              <p className="dev-project-task">{project.task}</p>
              <p className="dev-project-result">{project.result}</p>
            </div>
          </motion.div>
        </div>
        <div className="dev-project-info">
          <h3 className="dev-project-name">{project.name}</h3>
          <span className="dev-project-industry">{project.industry}</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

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

            <div className="dev-projects-list">
              {projects.map((p, i) => (
                <ProjectCard key={i} project={p} index={i} />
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
