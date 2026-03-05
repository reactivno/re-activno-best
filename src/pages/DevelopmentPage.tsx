import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { AnimatedSection, StaggerChildren, StaggerItem } from "@/components/AnimatedSection";
import { GlowOrb, FloatingParticles } from "@/components/LightEffects";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

/* ─── SVG Icons ─── */

const CheckSvg = () => (
  <svg viewBox="0 0 24 24" fill="none" className="branded-check-icon">
    <circle cx="12" cy="12" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.3"/>
    <path d="M8 12L11 15L16 9" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const uniqueIcons = [
  // SEO from day 1
  <svg key="0" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><path d="M14 34L20 26L26 30L34 16" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="34" cy="16" r="2.5" fill="hsl(28,100%,50%)"/><line x1="14" y1="14" x2="14" y2="36" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round"/><line x1="14" y1="36" x2="36" y2="36" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  // Scalable
  <svg key="1" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><rect x="14" y="14" width="20" height="20" rx="3" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><path d="M14 22H34" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><path d="M22 14V34" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/></svg>,
  // User-centric
  <svg key="2" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><circle cx="24" cy="20" r="6" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><path d="M14 36C14 30 18 26 24 26C30 26 34 30 34 36" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round"/></svg>,
];

const approachIcons = [
  // Discovery
  <svg key="0" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><circle cx="24" cy="24" r="14" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeDasharray="4 3"/><circle cx="24" cy="24" r="6" stroke="hsl(28,100%,50%)" strokeWidth="2"/><circle cx="24" cy="24" r="2" fill="hsl(28,100%,50%)"/></svg>,
  // Prototype
  <svg key="1" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><rect x="16" y="14" width="16" height="20" rx="2" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><line x1="20" y1="20" x2="28" y2="20" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.5"/><line x1="20" y1="24" x2="28" y2="24" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.5"/><line x1="20" y1="28" x2="25" y2="28" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.5"/></svg>,
  // Design
  <svg key="2" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><path d="M16 32L24 16L32 32" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><line x1="19" y1="26" x2="29" y2="26" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  // Launch
  <svg key="3" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><path d="M24 12V24L32 28" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="24" cy="24" r="14" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><circle cx="24" cy="24" r="2" fill="hsl(28,100%,50%)"/></svg>,
];

const deliverableIcons = [
  <svg key="0" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><rect x="14" y="30" width="4" height="6" rx="1" fill="hsl(28,100%,50%)" opacity="0.4"/><rect x="21" y="24" width="4" height="12" rx="1" fill="hsl(28,100%,50%)" opacity="0.6"/><rect x="28" y="16" width="4" height="20" rx="1" fill="hsl(28,100%,50%)" opacity="0.8"/></svg>,
  <svg key="1" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><circle cx="24" cy="24" r="8" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><path d="M24 12V16M24 32V36M12 24H16M32 24H36" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  <svg key="2" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><path d="M14 34L20 26L26 30L34 16" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="34" cy="16" r="2.5" fill="hsl(28,100%,50%)"/></svg>,
];

const trustIcons = [
  <svg key="0" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><path d="M14 34L20 26L26 30L34 16" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="34" cy="16" r="2.5" fill="hsl(28,100%,50%)"/><line x1="14" y1="14" x2="14" y2="36" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round"/><line x1="14" y1="36" x2="36" y2="36" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  <svg key="1" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><rect x="14" y="14" width="20" height="20" rx="3" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><line x1="14" y1="20" x2="34" y2="20" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><circle cx="24" cy="28" r="4" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><circle cx="24" cy="28" r="1.5" fill="hsl(28,100%,50%)"/></svg>,
  <svg key="2" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><circle cx="24" cy="24" r="14" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeDasharray="4 3"/><circle cx="24" cy="24" r="6" stroke="hsl(28,100%,50%)" strokeWidth="2"/><circle cx="24" cy="24" r="2" fill="hsl(28,100%,50%)"/></svg>,
  <svg key="3" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><circle cx="18" cy="18" r="4" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><circle cx="30" cy="18" r="4" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><circle cx="24" cy="32" r="4" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><line x1="21" y1="20" x2="27" y2="20" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><line x1="20" y1="21" x2="22" y2="29" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><line x1="28" y1="21" x2="26" y2="29" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/></svg>,
];

/* ─── Data ─── */

const navAnchors = [
  { href: "#approach", label: "Подход" },
  { href: "#projects", label: "Проекты" },
  { href: "#process", label: "Процесс" },
  { href: "#faq", label: "FAQ" },
];

const uniqueApproach = [
  {
    title: "SEO-оптимизация с нуля",
    desc: "Делаем сайт видимым для поисковиков с первых дней. Структура, скорость, семантика — всё закладывается на этапе разработки.",
  },
  {
    title: "Гибкость и масштабируемость",
    desc: "Учитываем дальнейший рост и изменения в бизнесе. Архитектура сайта готова к расширению каталога, новых разделов и интеграций.",
  },
  {
    title: "UX и дизайн для пользователя",
    desc: "Разрабатываем сайты, которые понравятся не только вам, но и вашим клиентам. Каждый элемент работает на конверсию.",
  },
];

const projects = [
  {
    name: "LUMFER",
    industry: "Производство светильников",
    task: "Создать каталог с фильтрацией и интеграцией с 1С.",
    result: "Рост органического трафика на 180% за 6 месяцев.",
    image: "/images/cases/lumfer.webp",
  },
  {
    name: "Ренессанс",
    industry: "Строительная компания",
    task: "Корпоративный сайт с акцентом на портфолио и доверие.",
    result: "Увеличение заявок с сайта в 2.5 раза.",
    image: "/images/cases/renessans.webp",
  },
  {
    name: "ARTMARI",
    industry: "E-commerce — мебель",
    task: "Интернет-магазин с каталогом и онлайн-оплатой.",
    result: "Запуск продаж через сайт с нуля.",
    image: "/images/cases/artmari.webp",
  },
];

const approachSteps = [
  {
    title: "Диагностика и ТЗ",
    desc: "Понимаем ваш бизнес, его цели и задачи. Анализируем конкурентов, целевую аудиторию и текущий сайт.",
    result: "Чёткое понимание задач и документированное ТЗ.",
  },
  {
    title: "Проектирование",
    desc: "Создаём макеты, разрабатываем структуру, проектируем взаимодействие. Прототипируем ключевые сценарии пользователя.",
    result: "Готовый прототип, согласованный с вами.",
  },
  {
    title: "Дизайн и разработка",
    desc: "Превращаем идеи в реальность: создаём уникальный дизайн, верстаем и программируем с учётом SEO и скорости.",
    result: "Готовый к запуску сайт с уникальным дизайном.",
  },
  {
    title: "Запуск и оптимизация",
    desc: "Публикуем сайт, подключаем аналитику, настраиваем цели. Постоянно оптимизируем для лучшего результата.",
    result: "Работающий сайт, который приносит заявки.",
  },
];

const deliverables = [
  { title: "Прозрачность и аналитика", desc: "Все, что мы делаем, мы отслеживаем и измеряем. Вы видите результат в цифрах." },
  { title: "Техническая готовность", desc: "Оптимизируем сайт для быстрого функционирования и хорошей индексации поисковыми системами." },
  { title: "Конверсия", desc: "Продуманный дизайн и оптимизированные страницы с фокусом на превращение посетителей в клиентов." },
];

const trustReasons = [
  { title: "Полный цикл разработки", desc: "От концепции до запуска и поддержки — всё в одних руках." },
  { title: "Сайт под бизнес-задачи", desc: "Не просто красивый дизайн, а инструмент для роста продаж." },
  { title: "SEO и конверсия с первого дня", desc: "Закладываем фундамент для продвижения ещё на этапе разработки." },
  { title: "Прозрачный процесс", desc: "Вы видите каждый этап, согласовываете решения и контролируете результат." },
];

const faqData = [
  { q: "Сколько времени займет разработка сайта?", a: "От 4 до 12 недель в зависимости от сложности проекта. Корпоративный сайт — от 4 недель, интернет-магазин — от 8 недель." },
  { q: "Какие этапы включает в себя разработка?", a: "Анализ и ТЗ, проектирование структуры, дизайн, вёрстка и программирование, тестирование, запуск и поддержка." },
  { q: "Как быстро мы увидим результаты?", a: "Сайт начинает приносить заявки с первых дней после запуска рекламы. Органический трафик растёт через 2–4 месяца." },
  { q: "Нужно ли нам предоставлять дизайн-макеты?", a: "Нет, мы разрабатываем дизайн с нуля. Если у вас есть брендбук или референсы — учтём их." },
  { q: "Какие дополнительные услуги вы предоставляете?", a: "SEO-продвижение, контекстная реклама, техническая поддержка сайта, интеграции с CRM и 1С." },
];

/* ─── Roadmap helpers ─── */

function ScrollDrawnLine() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start center", "end center"] });
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <div ref={containerRef} className="roadmap-scroll-line-container">
      <svg className="roadmap-scroll-svg" preserveAspectRatio="none" viewBox="0 0 4 100" fill="none">
        <line x1="2" y1="0" x2="2" y2="100" stroke="hsl(28,100%,50%)" strokeWidth="0.5" opacity="0.15" />
        <motion.line x1="2" y1="0" x2="2" y2="100" stroke="hsl(28,100%,50%)" strokeWidth="1.5" style={{ pathLength }} strokeLinecap="round" />
      </svg>
      <motion.div className="roadmap-scroll-dot" style={{ top: useTransform(scrollYProgress, [0, 1], ["0%", "100%"]) }} />
    </div>
  );
}

function RoadmapStep({ step, index }: { step: typeof approachSteps[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, x: -30 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: index * 0.12 }} className="roadmap-step">
      <div className="roadmap-rail">
        <motion.div className="roadmap-circle" initial={{ scale: 0 }} animate={isInView ? { scale: 1 } : {}} transition={{ duration: 0.4, delay: index * 0.12 + 0.1, type: "spring" }}>
          <div className="roadmap-step-icon">{approachIcons[index]}</div>
        </motion.div>
      </div>
      <div className="roadmap-content">
        <div className="glass-card card-padding">
          <div className="roadmap-step-number">0{index + 1}</div>
          <h3 className="roadmap-card-title">{step.title}</h3>
          <p className="roadmap-card-desc">{step.desc}</p>
          <p className="roadmap-card-result">↳ {step.result}</p>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Project Card ─── */

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: index * 0.12 }} className="glass-card overflow-hidden">
      <div className="relative aspect-video overflow-hidden">
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          loading="lazy"
        />
        <div className="absolute top-4 left-4">
          <span className="text-xs px-3 py-1.5 rounded-full" style={{ background: "hsl(var(--primary) / 0.9)", color: "hsl(var(--primary-foreground))" }}>{project.industry}</span>
        </div>
      </div>
      <div className="card-padding">
        <h3 className="text-xl font-bold mb-2" style={{ color: "hsl(var(--foreground))" }}>{project.name}</h3>
        <p className="text-body text-muted mb-3">{project.task}</p>
        <div className="flex items-start gap-2">
          <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 shrink-0 mt-0.5"><path d="M14 34L20 26L26 30L34 16" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="12" cy="12" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.3"/><path d="M8 12L11 15L16 9" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          <p className="text-sm font-medium gradient-text">{project.result}</p>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Hero bullets ─── */

const heroBullets = [
  "Ведём проект от концепции до готового продукта",
  "Уникальный дизайн, который выделяет на рынке",
  "Разработка под SEO и конверсии",
];

const heroBulletIcons = [
  <svg key="0" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.3"/><path d="M8 16L12 8L16 16" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><line x1="9.5" y1="13" x2="14.5" y2="13" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  <svg key="1" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.3"/><path d="M7 17L10 10L14 14L17 7" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><circle cx="17" cy="7" r="1.5" fill="hsl(28,100%,50%)"/></svg>,
  <svg key="2" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.3"/><rect x="8" y="8" width="8" height="8" rx="2" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><circle cx="12" cy="12" r="2" fill="hsl(28,100%,50%)"/></svg>,
];

/* ─── Component ─── */

const DevelopmentPage = () => {
  const [formData, setFormData] = useState({ name: "", contact: "", site: "" });
  const [formSent, setFormSent] = useState(false);

  useEffect(() => {
    document.title = "Веб-разработка, которая растит бизнес | Re:activno";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", "Проектируем и разрабатываем сайты, которые обеспечивают рост продаж. Корпоративные сайты, интернет-магазины, landing pages.");
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSent(true);
    setTimeout(() => setFormSent(false), 4000);
    setFormData({ name: "", contact: "", site: "" });
  };

  return (
    <div className="page-wrapper">
      <SiteHeader variant="seo" navLinks={navAnchors} onCtaClick={() => scrollTo("cta-final")} />

      <main>
        {/* ── 1. Hero ── */}
        <section className="seo-hero section-padding section-relative" id="hero">
          <GlowOrb color="28 100% 50%" size={800} position="center-right" />
          <div className="section-inner">
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Веб-разработка</span>
              </div>
            </AnimatedSection>
            <AnimatedSection>
              <h1 className="seo-hero-title">
                Веб-разработка, которая <span className="gradient-text">растит бизнес</span>
              </h1>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <p className="text-sub" style={{ marginBottom: "2rem", maxWidth: "52rem" }}>
                Проектируем и разрабатываем сайты, которые обеспечивают рост продаж.
                Наша цель — создавать платформы, которые работают на бизнес.
              </p>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div className="hero-features-grid" style={{ marginBottom: "2rem" }}>
                {heroBullets.map((b, i) => (
                  <motion.div key={i} className="hero-feature-card" whileHover={{ y: -4, borderColor: "hsl(28, 100%, 50%)" }}>
                    <span className="hero-feature-icon-svg">{heroBulletIcons[i]}</span>
                    <p className="hero-feature-text">{b}</p>
                  </motion.div>
                ))}
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.25}>
              <p className="text-body text-muted" style={{ marginBottom: "1.5rem" }}>
                • Быстрая отдача на вложения с первых месяцев работы
              </p>
            </AnimatedSection>
            <AnimatedSection delay={0.3}>
              <div className="hero-cta-group">
                <motion.button onClick={() => scrollTo("cta-final")} className="btn-primary" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                  Заказать консультацию по разработке <span className="animate-bounce-arrow">→</span>
                </motion.button>
                <p className="text-muted" style={{ fontSize: "0.9rem", lineHeight: 1.7, maxWidth: "28rem" }}>
                  Давайте обсудим, как сайт может приносить вам клиентов.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* ── 2. Почему наш подход уникален ── */}
        <section className="section-padding section-alt-bg section-relative" id="approach">
          <GlowOrb color="230 70% 50%" size={600} position="top-right" />
          <div className="section-inner">
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Наш подход</span>
              </div>
            </AnimatedSection>
            <AnimatedSection>
              <h2 className="heading-lg">Мы не просто разрабатываем сайты — <span className="gradient-text">мы создаём платформы для бизнеса</span></h2>
              <p className="text-sub" style={{ marginBottom: "2.5rem" }}>
                Мы понимаем, что сайт — это не просто «витрина», это инструмент, который должен работать на ваш бизнес. 
                Мы создаём платформы с оптимизированной архитектурой, способной увеличивать конверсию и быть гибкой для роста.
              </p>
            </AnimatedSection>
            <StaggerChildren className="grid-3col">
              {uniqueApproach.map((item, i) => (
                <StaggerItem key={i}>
                  <div className="icon-card">
                    <div className="problem-icon-svg">{uniqueIcons[i]}</div>
                    <h3 className="icon-card-title">{item.title}</h3>
                    <p className="icon-card-desc">{item.desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerChildren>
            <AnimatedSection delay={0.3}>
              <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
                <motion.button onClick={() => scrollTo("cta-final")} className="btn-primary" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                  Узнать больше о нашем подходе <span className="animate-bounce-arrow">→</span>
                </motion.button>
                <p className="text-muted" style={{ fontSize: "0.85rem", marginTop: "0.75rem" }}>Готовы поговорить о том, как наш подход может помочь вам?</p>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* ── 3. Наши проекты ── */}
        <section className="section-padding section-relative" id="projects">
          <GlowOrb color="28 100% 50%" size={600} position="center-left" />
          <div className="section-inner">
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Проекты</span>
              </div>
            </AnimatedSection>
            <AnimatedSection>
              <h2 className="heading-lg">Сайт — это не просто картинка, а <span className="gradient-text">инструмент продаж</span></h2>
              <p className="text-sub" style={{ marginBottom: "2.5rem" }}>
                Мы гордимся каждым проектом, который разрабатываем. Каждый сайт делает бизнес наших клиентов успешнее.
              </p>
            </AnimatedSection>
            <StaggerChildren className="grid-3col">
              {projects.map((p, i) => (
                <StaggerItem key={i}>
                  <ProjectCard project={p} index={i} />
                </StaggerItem>
              ))}
            </StaggerChildren>
            <AnimatedSection delay={0.3}>
              <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
                <Link to="/cases" className="btn-primary" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", textDecoration: "none" }}>
                  Посмотреть все проекты <span className="animate-bounce-arrow">→</span>
                </Link>
                <p className="text-muted" style={{ fontSize: "0.85rem", marginTop: "0.75rem" }}>Нажмите, чтобы увидеть все кейсы и узнать, что мы делаем.</p>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* ── 4. Как мы работаем (Roadmap) ── */}
        <section className="section-padding section-alt-bg section-relative" id="process">
          <GlowOrb color="28 100% 50%" size={600} position="center-right" />
          <div className="section-inner">
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Процесс</span>
              </div>
            </AnimatedSection>
            <AnimatedSection>
              <h2 className="heading-lg">Наш процесс <span className="gradient-text">разработки сайта</span></h2>
              <p className="text-sub" style={{ marginBottom: "2.5rem" }}>
                Мы следуем отработанному процессу, который помогает не только создать сайт, но и сделать его эффективным инструментом продаж.
              </p>
            </AnimatedSection>
            <div className="roadmap-wrapper" style={{ marginTop: "2.5rem" }}>
              <ScrollDrawnLine />
              <div className="roadmap-steps-list">
                {approachSteps.map((step, i) => (
                  <RoadmapStep key={i} step={step} index={i} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── 5. Что вы получите ── */}
        <section className="section-padding section-relative">
          <GlowOrb color="230 70% 50%" size={500} position="center-left" />
          <div className="section-inner">
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Результат</span>
              </div>
            </AnimatedSection>
            <AnimatedSection>
              <h2 className="heading-lg">Сайт, который работает <span className="gradient-text">на ваш бизнес</span></h2>
              <p className="text-sub" style={{ marginBottom: "2rem" }}>Наши сайты — это системы для роста.</p>
            </AnimatedSection>
            <StaggerChildren className="grid-3col">
              {deliverables.map((d, i) => (
                <StaggerItem key={i}>
                  <div className="icon-card">
                    <div className="problem-icon-svg">{deliverableIcons[i]}</div>
                    <h3 className="icon-card-title">{d.title}</h3>
                    <p className="icon-card-desc">{d.desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerChildren>
            <AnimatedSection delay={0.3}>
              <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
                <motion.button onClick={() => scrollTo("cta-final")} className="btn-primary" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                  Обсудить ваш проект <span className="animate-bounce-arrow">→</span>
                </motion.button>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* ── 6. Почему нам доверяют ── */}
        <section className="section-padding section-alt-bg section-relative">
          <GlowOrb color="230 70% 50%" size={500} position="center-right" />
          <div className="section-inner">
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Почему мы</span>
              </div>
            </AnimatedSection>
            <AnimatedSection>
              <h2 className="heading-lg">Почему нас <span className="gradient-text">выбирают компании</span></h2>
              <p className="text-sub" style={{ marginBottom: "2.5rem" }}>
                Мы работаем с разными нишами, но всегда придерживаемся одного подхода: создаём сайты, которые помогают бизнесу расти.
              </p>
            </AnimatedSection>
            <StaggerChildren className="grid-2col">
              {trustReasons.map((t, i) => (
                <StaggerItem key={i}>
                  <div className="icon-card">
                    <div className="problem-icon-svg">{trustIcons[i]}</div>
                    <h3 className="icon-card-title">{t.title}</h3>
                    <p className="icon-card-desc">{t.desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerChildren>
          </div>
        </section>

        {/* ── 7. FAQ ── */}
        <section className="section-padding section-relative" id="faq">
          <GlowOrb color="230 70% 50%" size={400} position="bottom-left" />
          <div className="section-inner" style={{ maxWidth: "48rem" }}>
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">FAQ</span>
              </div>
              <h2 className="heading-lg">Ответы на <span className="gradient-text">частые вопросы</span></h2>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <Accordion type="single" collapsible className="stack stack-4">
                {faqData.map((f, i) => (
                  <AccordionItem key={i} value={`faq-${i}`} className="glass-card" style={{ borderRadius: "1rem", overflow: "hidden", border: "1px solid hsl(var(--border) / 0.6)" }}>
                    <AccordionTrigger className="px-6 py-5 hover:no-underline" style={{ fontSize: "1.05rem", fontWeight: 600 }}>
                      {f.q}
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-5">
                      <p className="text-muted" style={{ lineHeight: 1.7 }}>{f.a}</p>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </AnimatedSection>
          </div>
        </section>

        {/* ── 8. Финальный CTA ── */}
        <section className="section-padding section-alt-bg section-relative" id="cta-final">
          <GlowOrb color="28 100% 50%" size={700} position="center" />
          <FloatingParticles count={15} color="230 80% 60%" />
          <div className="section-inner" style={{ maxWidth: "48rem", textAlign: "center" }}>
            <AnimatedSection>
              <div className="section-label" style={{ justifyContent: "center" }}>
                <div className="section-label-line" />
                <span className="section-label-text">Следующий шаг</span>
                <div className="section-label-line" />
              </div>
            </AnimatedSection>
            <AnimatedSection>
              <h2 className="heading-lg">Готовы <span className="gradient-text">начать?</span></h2>
              <p className="text-sub" style={{ marginBottom: "2rem", marginLeft: "auto", marginRight: "auto" }}>
                Давайте обсудим, какой сайт подойдёт именно вашему бизнесу.
              </p>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <div className="cta-checklist" style={{ textAlign: "left", display: "inline-block", marginBottom: "2.5rem" }}>
                {["Обсудим задачи вашего бизнеса", "Предложим оптимальное решение", "Рассчитаем сроки и стоимость"].map((item, i) => (
                  <div key={i} className="cta-check-item">
                    <svg viewBox="0 0 24 24" fill="none" className="cta-check-svg"><circle cx="12" cy="12" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.3"/><path d="M8 12L11 15L16 9" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    <span className="cta-check-text">{item}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <form onSubmit={handleSubmit} className="glass-card card-padding">
                <div className="form-stack">
                  <input type="text" placeholder="Ваше имя" value={formData.name} onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))} className="form-input" required />
                  <input type="text" placeholder="Телефон или Email" value={formData.contact} onChange={(e) => setFormData(prev => ({ ...prev, contact: e.target.value }))} className="form-input" required />
                  <input type="text" placeholder="Сайт (если есть)" value={formData.site} onChange={(e) => setFormData(prev => ({ ...prev, site: e.target.value }))} className="form-input" />
                  {formSent ? (
                    <div className="seo-form-success">Спасибо! Мы свяжемся с вами.</div>
                  ) : (
                    <motion.button type="submit" className="btn-primary btn-primary-full" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      Запросить консультацию <span className="animate-bounce-arrow">→</span>
                    </motion.button>
                  )}
                </div>
              </form>
            </AnimatedSection>
            <AnimatedSection delay={0.3}>
              <div className="cta-contacts" style={{ marginTop: "2rem" }}>
                <a href="tel:+78412461415" className="cta-contact-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  <span>+7 (841) 246-14-15</span>
                </a>
                <a href="mailto:info@re-activno.ru" className="cta-contact-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  <span>info@re-activno.ru</span>
                </a>
                <div className="cta-contact-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                  <span>г. Пенза, ул. Красная, 9</span>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>
      </main>

      <SiteFooter />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Веб-разработка",
        provider: {
          "@type": "Organization",
          name: "Re:activno",
          url: "https://econo-scale-engine.lovable.app",
        },
        description: "Проектируем и разрабатываем сайты, которые обеспечивают рост продаж. Корпоративные сайты, интернет-магазины, landing pages.",
        areaServed: "RU",
      }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqData.map(f => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }) }} />
    </div>
  );
};

export default DevelopmentPage;
