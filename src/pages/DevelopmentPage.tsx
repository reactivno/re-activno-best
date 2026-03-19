import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

/* ─── Data ─── */

const navAnchors = [
  { href: "#approach", label: "Подход" },
  { href: "#projects", label: "Проекты" },
  { href: "#process", label: "Процесс" },
  { href: "#faq", label: "FAQ" },
];

const projects = [
  {
    name: "LumFer",
    industry: "Производство светильников",
    task: "Создать каталог с фильтрацией и интеграцией с 1С.",
    result: "Рост органического трафика на 180% за 6 месяцев.",
    image: "/images/cases/lumfer-hero.png",
    url: "lumfer.ru",
  },
  {
    name: "Артмари",
    industry: "Стоматология",
    task: "Увеличить конверсию в онлайн-запись на приём.",
    result: "Рост онлайн-записей на приём.",
    image: "/images/cases/artmari-stom.jpg",
    url: "artmari-stom.ru",
  },
  {
    name: "DIAMARE",
    industry: "Ювелирные изделия",
    task: "Запустить розничный и оптовый интернет-магазин.",
    result: "Единая платформа для розницы и опта.",
    image: "/images/cases/diamare-hero.png",
    url: "diamare.ru",
  },
];

const processSteps = [
  {
    num: "01",
    title: "Диагностика и ТЗ",
    desc: "Понимаем ваш бизнес, его цели и задачи. Анализируем конкурентов, целевую аудиторию и текущий сайт.",
    result: "Чёткое понимание задач и документированное ТЗ.",
  },
  {
    num: "02",
    title: "Проектирование",
    desc: "Создаём макеты, разрабатываем структуру, проектируем взаимодействие. Прототипируем ключевые сценарии пользователя.",
    result: "Готовый прототип, согласованный с вами.",
  },
  {
    num: "03",
    title: "Дизайн и разработка",
    desc: "Превращаем идеи в реальность: создаём уникальный дизайн, верстаем и программируем с учётом SEO и скорости.",
    result: "Готовый к запуску сайт с уникальным дизайном.",
  },
  {
    num: "04",
    title: "Запуск и оптимизация",
    desc: "Публикуем сайт, подключаем аналитику, настраиваем цели. Постоянно оптимизируем для лучшего результата.",
    result: "Работающий сайт, который приносит заявки.",
  },
];

const faqData = [
  { q: "Сколько времени займет разработка сайта?", a: "От 4 до 12 недель в зависимости от сложности проекта. Корпоративный сайт — от 4 недель, интернет-магазин — от 8 недель." },
  { q: "Какие этапы включает в себя разработка?", a: "Анализ и ТЗ, проектирование структуры, дизайн, вёрстка и программирование, тестирование, запуск и поддержка." },
  { q: "Как быстро мы увидим результаты?", a: "Сайт начинает приносить заявки с первых дней после запуска рекламы. Органический трафик растёт через 2–4 месяца." },
  { q: "Нужно ли нам предоставлять дизайн-макеты?", a: "Нет, мы разрабатываем дизайн с нуля. Если у вас есть брендбук или референсы — учтём их." },
  { q: "Какие дополнительные услуги вы предоставляете?", a: "SEO-продвижение, контекстная реклама, техническая поддержка сайта, интеграции с CRM и 1С." },
];

/* ─── Animated helpers ─── */

function FadeIn({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function ParallaxImage({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  return (
    <div ref={ref} className={`dev-parallax-wrap ${className}`}>
      <motion.img src={src} alt={alt} loading="lazy" style={{ y }} className="dev-parallax-img" />
    </div>
  );
}

/* ─── Roadmap helpers (matching other pages) ─── */

const processIcons = [
  <svg key="0" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><circle cx="24" cy="24" r="14" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeDasharray="4 3"/><circle cx="24" cy="24" r="6" stroke="hsl(28,100%,50%)" strokeWidth="2"/><circle cx="24" cy="24" r="2" fill="hsl(28,100%,50%)"/></svg>,
  <svg key="1" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><rect x="16" y="14" width="16" height="20" rx="2" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><line x1="20" y1="20" x2="28" y2="20" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.5"/><line x1="20" y1="24" x2="28" y2="24" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.5"/><line x1="20" y1="28" x2="25" y2="28" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.5"/></svg>,
  <svg key="2" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><path d="M16 32L24 16L32 32" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><line x1="19" y1="26" x2="29" y2="26" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  <svg key="3" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><path d="M24 12V24L32 28" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="24" cy="24" r="14" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><circle cx="24" cy="24" r="2" fill="hsl(28,100%,50%)"/></svg>,
];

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

function RoadmapStep({ step, index }: { step: typeof processSteps[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, x: -30 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: index * 0.12 }} className="roadmap-step">
      <div className="roadmap-rail">
        <motion.div className="roadmap-circle" initial={{ scale: 0 }} animate={isInView ? { scale: 1 } : {}} transition={{ duration: 0.4, delay: index * 0.12 + 0.1, type: "spring" }}>
          <div className="roadmap-step-icon">{processIcons[index]}</div>
        </motion.div>
      </div>
      <div className="roadmap-content">
        <div className="glass-card card-padding">
          <div className="roadmap-step-number">{step.num}</div>
          <h3 className="roadmap-card-title">{step.title}</h3>
          <p className="roadmap-card-desc">{step.desc}</p>
          <p className="roadmap-card-result">↳ {step.result}</p>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Full-screen project card — hero style ─── */

function FullProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <FadeIn delay={index * 0.15}>
      <motion.div
        className="dev-project-card"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        whileHover={{ y: -6 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="dev-project-image-wrap">
          {/* Background screenshot */}
          <motion.img
            src={project.image}
            alt={project.name}
            loading="eager"
            animate={{
              scale: hovered ? 1.12 : 1.02,
              filter: hovered ? "brightness(0.35) saturate(1.2)" : "brightness(0.45) saturate(0.9)",
            }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="dev-project-image"
          />

          {/* Gradient overlay always visible */}
          <div className="dev-project-gradient-always" />

          {/* Logo / Brand name — centered, large */}
          <motion.div
            className="dev-project-logo-center"
            animate={{
              opacity: hovered ? 0 : 1,
              scale: hovered ? 0.9 : 1,
              y: hovered ? -20 : 0,
            }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="dev-project-logo-text">{project.name}</span>
            <span className="dev-project-logo-sub">{project.industry}</span>
          </motion.div>

          {/* Shine sweep on hover */}
          <motion.div
            className="dev-project-shine"
            animate={{ x: hovered ? "200%" : "-100%" }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          />

          {/* Hover: only orange CTA button */}
          <AnimatePresence>
            {hovered && (
              <motion.div
                className="dev-project-hover-cta"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <a
                  href={`https://${project.url}`}
                  target="_blank"
                  rel="noreferrer"
                  className="dev-project-cta-sphere"
                >
                  <span className="dev-project-cta-sphere-inner">
                    <span>Смотреть<br/>сайт</span>
                  </span>
                  <span className="dev-project-cta-sphere-ring" />
                  <span className="dev-project-cta-sphere-ring dev-project-cta-sphere-ring-2" />
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom info bar */}
        <div className="dev-project-info">
          <h3 className="dev-project-name">{project.name}</h3>
          <div className="dev-project-info-right">
            <span className="dev-project-industry">{project.industry}</span>
          </div>
        </div>
      </motion.div>
    </FadeIn>
  );
}

/* ─── Component ─── */

const DevelopmentPage = () => {
  const [formData, setFormData] = useState({ name: "", contact: "", site: "" });
  const [formSent, setFormSent] = useState(false);

  useEffect(() => {
    document.title = "Веб-разработка, которая растит бизнес | Re:activno";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", "Проектируем и разрабатываем сайты, которые обеспечивают рост продаж.");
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
    <div className="dev-page">
      <SiteHeader variant="seo" navLinks={navAnchors} onCtaClick={() => scrollTo("cta-final")} />

      <main>
        {/* ═══ 1. HERO ═══ */}
        <section className="dev-hero" id="hero">
          {/* Animated gradient background */}
          <div className="dev-hero-gradient" />

          <div className="dev-hero-inner">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="dev-hero-tag"
            >
              <span>Веб-разработка</span>
            </motion.div>

            <motion.h1
              className="dev-hero-title"
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              Веб-разработка,
              <br />
              которая <span className="dev-hero-accent">растит бизнес</span>
            </motion.h1>

            <motion.p
              className="dev-hero-sub"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55 }}
            >
              Проектируем и разрабатываем сайты, которые обеспечивают рост продаж.
              <br className="hidden md:block" />
              Наша цель — создавать платформы, которые работают на бизнес.
            </motion.p>

            <motion.div
              className="hero-features-grid"
              style={{ marginBottom: "2rem" }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              {[
                {
                  text: "Ведём проект от концепции до готового продукта",
                  icon: <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.3"/><path d="M8 16L12 8L16 16" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><line x1="9.5" y1="13" x2="14.5" y2="13" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round"/></svg>,
                },
                {
                  text: "Используем уникальные подходы в дизайне",
                  icon: <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.3"/><path d="M7 17L10 10L14 14L17 7" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><circle cx="17" cy="7" r="1.5" fill="hsl(28,100%,50%)"/></svg>,
                },
                {
                  text: "Разработка под SEO и конверсии",
                  icon: <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.3"/><rect x="8" y="8" width="8" height="8" rx="2" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><circle cx="12" cy="12" r="2" fill="hsl(28,100%,50%)"/></svg>,
                },
                {
                  text: "Быстрая отдача с первых месяцев",
                  icon: <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.3"/><path d="M12 6V12L16 14" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
                },
              ].map((b, i) => (
                <motion.div
                  key={i}
                  className="hero-feature-card"
                  whileHover={{ y: -4, borderColor: "hsl(28, 100%, 50%)" }}
                >
                  <span className="hero-feature-icon-svg">{b.icon}</span>
                  <p className="hero-feature-text">{b.text}</p>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="dev-hero-cta-wrap"
            >
              <motion.button
                onClick={() => scrollTo("cta-final")}
                className="dev-btn-primary"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                Заказать консультацию по разработке сайта
              </motion.button>
              <p className="dev-hero-micro">Давайте обсудим, как сайт может приносить вам клиентов.</p>
            </motion.div>
          </div>

          <motion.div
            className="dev-scroll-hint"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            <span>scroll</span>
            <motion.div
              className="dev-scroll-line"
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 2.5 }}
            />
          </motion.div>
        </section>

        {/* ═══ 2. UNIQUE APPROACH ═══ */}
        <section className="dev-section" id="approach">
          <div className="dev-section-inner">
            <FadeIn>
              <p className="dev-section-tag">Наш подход</p>
              <h2 className="dev-heading">
                Мы не просто разрабатываем сайты —<br />
                <span className="dev-heading-accent">мы создаём платформы для бизнеса</span>
              </h2>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="dev-text-lead">
                Мы понимаем, что сайт — это не просто «витрина», это инструмент,
                который должен работать на ваш бизнес. Мы создаём платформы с оптимизированной
                архитектурой, способной увеличивать конверсию и быть гибкой для роста.
              </p>
            </FadeIn>

            <div className="dev-approach-grid">
              {[
                {
                  title: "SEO-оптимизация с нуля",
                  desc: "Делаем сайт видимым для поисковиков с первых дней.",
                  icon: (
                    <svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="1.5" /><path d="M14 34L20 26L26 30L34 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><circle cx="34" cy="16" r="2.5" fill="currentColor"/></svg>
                  ),
                },
                {
                  title: "Гибкость и масштабируемость",
                  desc: "Учитываем дальнейший рост и изменения в бизнесе.",
                  icon: (
                    <svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="1.5" /><rect x="14" y="14" width="20" height="20" rx="3" stroke="currentColor" strokeWidth="1.5"/><path d="M14 22H34M22 14V34" stroke="currentColor" strokeWidth="1.5"/></svg>
                  ),
                },
                {
                  title: "UX-дизайн для пользователя",
                  desc: "Разрабатываем сайты, которые понравятся вашим клиентам.",
                  icon: (
                    <svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="1.5" /><circle cx="24" cy="20" r="6" stroke="currentColor" strokeWidth="1.5"/><path d="M14 36C14 30 18 26 24 26C30 26 34 30 34 36" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                  ),
                },
              ].map((item, i) => (
                <FadeIn key={i} delay={i * 0.12} className="dev-approach-card">
                  <motion.div
                    className="dev-approach-card-inner"
                    whileHover={{ y: -8, boxShadow: "0 30px 60px hsl(230, 75%, 5%, 0.4), 0 0 30px hsl(28, 100%, 50%, 0.1)" }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="dev-approach-icon">{item.icon}</div>
                    <h3 className="dev-approach-title">{item.title}</h3>
                    <p className="dev-approach-desc">{item.desc}</p>
                  </motion.div>
                </FadeIn>
              ))}
            </div>

            <FadeIn delay={0.3}>
              <div className="dev-center-cta">
                <motion.button
                  onClick={() => scrollTo("cta-final")}
                  className="dev-btn-outline"
                  whileHover={{ scale: 1.03, backgroundColor: "hsl(28, 100%, 50%)", color: "#fff", borderColor: "hsl(28, 100%, 50%)" }}
                  whileTap={{ scale: 0.98 }}
                >
                  Узнать больше о нашем подходе
                </motion.button>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ═══ 3. PROJECTS — LARGE VISUAL ═══ */}
        <section className="dev-section dev-section-dark" id="projects">
          <div className="dev-section-inner">
            <FadeIn>
              <p className="dev-section-tag dev-section-tag-light">Проекты</p>
              <h2 className="dev-heading dev-heading-light">
                Сайт — это не просто картинка,<br />
                а <span className="dev-heading-accent">инструмент продаж</span>
              </h2>
              <p className="dev-text-lead dev-text-lead-light">
                Наши работы говорят сами за себя.
              </p>
            </FadeIn>

            <div className="dev-projects-list">
              {projects.map((p, i) => (
                <FullProjectCard key={i} project={p} index={i} />
              ))}
            </div>

            <FadeIn delay={0.2}>
              <div className="dev-center-cta">
                <Link to="/cases" className="dev-btn-outline dev-btn-outline-light">
                  Посмотреть все проекты →
                </Link>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ═══ 4. HOW WE WORK ═══ */}
        <section className="dev-section" id="process">
          <div className="dev-section-inner">
            <FadeIn>
              <p className="dev-section-tag">Процесс</p>
              <h2 className="dev-heading">
                Наш процесс<br />
                <span className="dev-heading-accent">разработки сайта</span>
              </h2>
              <p className="dev-text-lead">
                Мы следуем отработанному процессу, который помогает не только создать сайт,
                но и сделать его эффективным инструментом продаж.
              </p>
            </FadeIn>

            <div className="roadmap-wrapper" style={{ marginTop: "2.5rem" }}>
              <ScrollDrawnLine />
              <div className="roadmap-steps-list">
                {processSteps.map((step, i) => (
                  <RoadmapStep key={i} step={step} index={i} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══ 5. WHAT YOU GET ═══ */}
        <section className="dev-section dev-section-alt">
          <div className="dev-section-inner">
            <FadeIn>
              <p className="dev-section-tag">Результат</p>
              <h2 className="dev-heading">
                Сайт, который работает<br />
                <span className="dev-heading-accent">на ваш бизнес</span>
              </h2>
              <p className="dev-text-lead">Наши сайты — это системы для роста.</p>
            </FadeIn>

            <div className="dev-results-grid">
              {[
                {
                  title: "Прозрачность и аналитика",
                  desc: "Все, что мы делаем, мы отслеживаем и измеряем. Вы видите результат в цифрах.",
                  icon: (
                    <svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><rect x="14" y="30" width="4" height="6" rx="1" fill="hsl(28,100%,50%)" opacity="0.4"/><rect x="21" y="24" width="4" height="12" rx="1" fill="hsl(28,100%,50%)" opacity="0.6"/><rect x="28" y="16" width="4" height="20" rx="1" fill="hsl(28,100%,50%)" opacity="0.8"/></svg>
                  ),
                },
                {
                  title: "Техническая готовность",
                  desc: "Оптимизируем сайт для быстрого функционирования и хорошей индексации.",
                  icon: (
                    <svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><circle cx="24" cy="24" r="8" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><path d="M24 12V16M24 32V36M12 24H16M32 24H36" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round"/></svg>
                  ),
                },
                {
                  title: "Конверсия",
                  desc: "Продуманный дизайн и оптимизированные страницы с фокусом на конверсию.",
                  icon: (
                    <svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><path d="M14 34L20 26L26 30L34 16" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="34" cy="16" r="2.5" fill="hsl(28,100%,50%)"/></svg>
                  ),
                },
              ].map((d, i) => (
                <FadeIn key={i} delay={i * 0.1}>
                  <motion.div
                    className="dev-result-card"
                    whileHover={{ y: -6, boxShadow: "0 24px 48px hsl(230, 75%, 5%, 0.4)" }}
                  >
                    <div className="dev-approach-icon">{d.icon}</div>
                    <h3 className="dev-result-title">{d.title}</h3>
                    <p className="dev-result-desc">{d.desc}</p>
                  </motion.div>
                </FadeIn>
              ))}
            </div>

            <FadeIn delay={0.3}>
              <div className="dev-center-cta">
                <motion.button
                  onClick={() => scrollTo("cta-final")}
                  className="dev-btn-primary"
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Обсудить ваш проект
                </motion.button>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ═══ 6. TRUST ═══ */}
        <section className="dev-section">
          <div className="dev-section-inner">
            <FadeIn>
              <p className="dev-section-tag">Почему мы</p>
              <h2 className="dev-heading">
                Почему нас выбирают<br />
                <span className="dev-heading-accent">компании</span>
              </h2>
              <p className="dev-text-lead">
                Мы работаем с разными нишами, но всегда придерживаемся одного подхода:
                создаём сайты, которые помогают бизнесу расти.
              </p>
            </FadeIn>

            <div className="dev-trust-grid">
              {[
                { title: "Полный цикл разработки", desc: "От концепции до запуска и поддержки — всё в одних руках." },
                { title: "Сайт под бизнес-задачи", desc: "Не просто красивый дизайн, а инструмент для роста продаж." },
                { title: "SEO и конверсия с первого дня", desc: "Закладываем фундамент для продвижения ещё на этапе разработки." },
                { title: "Прозрачный процесс", desc: "Вы видите каждый этап, согласовываете решения и контролируете результат." },
              ].map((t, i) => (
                <FadeIn key={i} delay={i * 0.08}>
                  <motion.div
                    className="dev-trust-card"
                    whileHover={{ y: -4, borderColor: "hsl(28, 100%, 50%)" }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="dev-trust-num">0{i + 1}</div>
                    <h3 className="dev-trust-title">{t.title}</h3>
                    <p className="dev-trust-desc">{t.desc}</p>
                  </motion.div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ 7. FAQ ═══ */}
        <section className="dev-section dev-section-alt" id="faq">
          <div className="dev-section-inner dev-narrow">
            <FadeIn>
              <p className="dev-section-tag">FAQ</p>
              <h2 className="dev-heading">
                Ответы на<br />
                <span className="dev-heading-accent">частые вопросы</span>
              </h2>
            </FadeIn>
            <FadeIn delay={0.1}>
              <Accordion type="single" collapsible className="dev-faq-list">
                {faqData.map((f, i) => (
                  <AccordionItem key={i} value={`faq-${i}`} className="dev-faq-item">
                    <AccordionTrigger className="dev-faq-trigger">
                      {f.q}
                    </AccordionTrigger>
                    <AccordionContent className="dev-faq-content">
                      <p>{f.a}</p>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </FadeIn>
          </div>
        </section>

        {/* ═══ 8. FINAL CTA ═══ */}
        <section className="dev-section dev-section-cta" id="cta-final">
          <div className="dev-section-inner dev-narrow" style={{ textAlign: "center" }}>
            <FadeIn>
              <h2 className="dev-heading dev-heading-light">
                Готовы <span className="dev-heading-accent">начать?</span>
              </h2>
              <p className="dev-text-lead dev-text-lead-light">
                Давайте обсудим, какой сайт подойдёт именно вашему бизнесу.
              </p>
            </FadeIn>
            <FadeIn delay={0.15}>
              <form onSubmit={handleSubmit} className="dev-cta-form">
                <input
                  type="text"
                  placeholder="Ваше имя"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="dev-input"
                  required
                />
                <input
                  type="text"
                  placeholder="Телефон или Email"
                  value={formData.contact}
                  onChange={(e) => setFormData(prev => ({ ...prev, contact: e.target.value }))}
                  className="dev-input"
                  required
                />
                <input
                  type="text"
                  placeholder="Сайт (если есть)"
                  value={formData.site}
                  onChange={(e) => setFormData(prev => ({ ...prev, site: e.target.value }))}
                  className="dev-input"
                />
                <AnimatePresence mode="wait">
                  {formSent ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="dev-form-success"
                    >
                      ✓ Спасибо! Мы свяжемся с вами.
                    </motion.div>
                  ) : (
                    <motion.button
                      key="submit"
                      type="submit"
                      className="dev-btn-primary dev-btn-full"
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Запросить консультацию
                    </motion.button>
                  )}
                </AnimatePresence>
              </form>
            </FadeIn>
            <FadeIn delay={0.25}>
              <div className="dev-cta-contacts">
                <a href="tel:+78412461415">+7 (841) 246-14-15</a>
                <a href="mailto:info@re-activno.ru">info@re-activno.ru</a>
                <span>г. Пенза, ул. Красная, 9</span>
              </div>
            </FadeIn>
          </div>
        </section>
      </main>

      <SiteFooter />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Веб-разработка",
        provider: { "@type": "Organization", name: "Re:activno", url: "https://econo-scale-engine.lovable.app" },
        description: "Проектируем и разрабатываем сайты, которые обеспечивают рост продаж.",
        areaServed: "RU",
      }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqData.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }) }} />
    </div>
  );
};

export default DevelopmentPage;
