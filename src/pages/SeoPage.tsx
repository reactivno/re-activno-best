import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useScroll, useTransform, useInView } from "framer-motion";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { AnimatedSection, StaggerChildren, StaggerItem } from "@/components/AnimatedSection";

/* ─── Data ─── */

const navAnchors = [
  { href: "#problems", label: "Проблемы" },
  { href: "#process", label: "Процесс" },
  { href: "#cases", label: "Кейсы" },
  { href: "#solution", label: "Решение" },
  { href: "#about", label: "О нас" },
];

const problems = [
  { title: "Сайт невидим в поиске", desc: "Потенциальные клиенты находят конкурентов, а не вас" },
  { title: "Теряете 70% прибыли", desc: "Каждый день без SEO = упущенная выручка" },
  { title: "Клиенты уходят к конкурентам", desc: "Те, кто выше в поиске, получают ваших клиентов" },
  { title: "Реклама слишком дорогая", desc: "Стоимость клика растет, а ROI падает" },
];

const steps = [
  { title: "Глубокий аудит", time: "1-2 недели", desc: "Комплексный анализ сайта, конкурентов и ниши", items: ["Технический аудит сайта (скорость, ошибки, индексация)", "Анализ текущих позиций и видимости", "Исследование конкурентов и их стратегий", "SEO-аудит контента и структуры", "Анализ ссылочного профиля"] },
  { title: "SEO-стратегия", time: "1 неделя", desc: "Разработка детального плана продвижения с KPI", items: ["Подбор и кластеризация ключевых слов", "Составление семантического ядра", "Планирование контент-стратегии", "Установка четких KPI и временных рамок", "Расчет прогнозируемого ROI"] },
  { title: "Техническая оптимизация", time: "2-4 недели", desc: "Устранение технических проблем и оптимизация сайта", items: ["Исправление критических ошибок", "Оптимизация скорости загрузки", "Настройка правильной индексации", "Улучшение мобильной версии", "Настройка аналитики и отслеживания"] },
  { title: "Контентная оптимизация", time: "Постоянно", desc: "Создание и оптимизация контента под запросы", items: ["Оптимизация существующих страниц", "Создание новых целевых страниц", "Написание SEO-текстов и статей", "Оптимизация метатегов и заголовков", "Улучшение пользовательского опыта"] },
  { title: "Наращивание ссылочной массы", time: "Постоянно", desc: "Получение качественных внешних ссылок", items: ["Анализ возможностей для линкбилдинга", "Размещение в качественных каталогах", "Гостевые публикации на тематических сайтах", "Работа с отзывными площадками", "Мониторинг и дисавуирование токсичных ссылок"] },
  { title: "Мониторинг и рост", time: "Постоянно", desc: "Отслеживание позиций и корректировка стратегии", items: ["Ежедневный мониторинг позиций", "Анализ трафика и конверсий", "Отслеживание действий конкурентов", "Корректировка стратегии при необходимости", "Масштабирование успешных направлений"] },
  { title: "Аналитика и отчеты", time: "Еженедельно/Ежемесячно", desc: "Подробная отчетность по всем показателям", items: ["Еженедельные промежуточные отчеты", "Ежемесячные детальные отчеты", "Анализ ROI и окупаемости", "Рекомендации по дальнейшему развитию", "Планирование следующих этапов работы"] },
  { title: "Достижение целей", time: "6-12 месяцев", desc: "Выход в ТОП и стабильный поток клиентов", items: ["Достижение заявленных KPI", "Стабильные позиции в ТОП-10", "Рост органического трафика в несколько раз", "Увеличение количества лидов и продаж", "Планирование долгосрочного развития"] },
];

const timelines = [
  { label: "Техническая оптимизация", time: "1-2 мес" },
  { label: "Первые заявки", time: "3-4 мес" },
  { label: "Стабильный рост", time: "6-8 мес" },
  { label: "Лидерство в нише", time: "10-12 мес" },
];

const tariffs = [
  {
    name: "ProServices", subtitle: "Для сайта с услугами",
    price: "55 000", currency: "₽ /месяц",
    items: ["Технический аудит сайта", "Базовая оптимизация скорости", "Настройка аналитики", "Исправление критичных ошибок", "SEO-стратегия на 6 месяцев", "Ежемесячные отчеты"],
    result: "Первые результаты через 3-4 месяца",
  },
  {
    name: "ProCatalog", subtitle: "Для сайта каталога",
    price: "70 000", currency: "₽ /месяц",
    items: ["Всё из пакета ProServices", "Глубокая техническая доработка", "Устранение дублей и битых ссылок", "Корректировка метатегов и контента", "A/B-тестирование ключевых страниц", "Ежемесячные отчеты", "Настройка сквозной аналитики", "Еженедельные созвоны", "Персональный менеджер"],
    result: "Стабильный рост через 2-3 месяца",
  },
  {
    name: "ProShop", subtitle: "Для интернет-магазина",
    price: "80 000", currency: "₽ /месяц",
    items: ["Всё из пакета ProCatalog", "Комплексная работа с контентом", "Линкбилдинг стратегия", "Оптимизация конверсий", "Отчет по заявкам", "Консультации по UX/UI", "Приоритетная поддержка"],
    result: "Доминирование в нише за 6 месяцев",
  },
];

const bonuses = [
  { title: "Бесплатный аудит", desc: "Полный технический аудит вашего сайта" },
  { title: "SEO-аудит сайта", desc: "Детальный анализ SEO-показателей" },
  { title: "Консультация эксперта", desc: "Персональная консультация с руководителем отдела" },
];

const cases = [
  {
    name: "Табакерия", desc: "Розничная сеть табачной продукции",
    highlight: "Подняли трафик в 3,7 раза",
    metrics: [
      { label: "Трафика за 9 месяцев", value: "+369%" },
      { label: "Увеличили продажи", value: "в 3.25 раза" },
      { label: "Индекс видимости", value: "+154 000" },
      { label: "Запросов в ТОП 10", value: "+69%" },
    ],
    file: "https://b2b.re-activno.ru/assets/docs/case-tab.zip",
  },
  {
    name: "Полевой", desc: "Производитель запчастей для сельхоз. техники",
    highlight: "Увеличили конверсию сайта с 2,8% до 4%",
    metrics: [
      { label: "Трафика за 10 месяцев", value: "+400%" },
      { label: "Увеличили продажи", value: "в 3.5 раза" },
      { label: "Запросов в ТОП 10", value: "+1 907%" },
      { label: "Исправили тех. ошибок", value: "22 539" },
    ],
    file: "https://b2b.re-activno.ru/assets/docs/case-pol.zip",
  },
  {
    name: "Море протезов", desc: "Производитель протезов",
    highlight: "Рост трафика за 4 месяца",
    metrics: [
      { label: "Трафика за 4 месяца", value: "+204%" },
      { label: "Индекс видимости за 8 мес", value: "+999%" },
      { label: "Конверсия в заявки", value: "4,5%" },
      { label: "Запросов в ТОП 10", value: "+266%" },
    ],
    file: "https://b2b.re-activno.ru/assets/docs/case-mp.zip",
  },
];

const achievements = [
  { value: "8 лет", label: "опыта" },
  { value: "100+", label: "успешных проектов" },
  { value: "ROI 300%", label: "окупаемость" },
];

const expertise = ["Техническое SEO", "Контент-маркетинг", "Аналитика и ROI", "Локальное SEO", "E-commerce SEO", "Конкурентный анализ"];

const reviews = [
  {
    name: "Анна",
    role: 'Маркетолог компании "Хиркост" / Бренд медицинской одежды',
    text: "Команда «Реактивно» быстро включилась в работу и приступила к доработкам для повышения трафика и функциональности сайта. В нашем проекте они выступают полноценными участниками команды, хотя и работают удаленно. Весь процесс организован чётко, слаженно и с глубоким пониманием нашей специфики.",
    badge: "ROI 340%",
  },
  {
    name: "Игорь",
    role: 'Маркетолог компании "Полевой" / Производство сельхоз. Техники',
    text: "Очень рад нашему знакомству и сотрудничеству. Ещё хочу сказать отдельное, спасибо за ваше терпение. Наш сайт хоть и не самый профессионально написанный, но благодаря вашим специалистам, он растёт и приносит продажи. Желаю процветания вашей организации и надеюсь на наше дальнейшее плодотворное сотрудничество.",
    badge: "+400% трафика",
  },
  {
    name: "Максим",
    role: "Генеральный директор / ИтСити",
    text: "Хочу поблагодарить всю команду за то, что вывели нашу сеть в ТОП и привели не мало клиентов! Спасибо Олегу за дружеское отношение к нам, с пониманием и уважением. Спасибо руководству за лояльное отношение и за создание крутой компании! Благодаря вам, мы растем намного быстрее! Успехов и процветания вашей организации.",
    badge: "70% органических лидов",
  },
];

const faqData = [
  { q: "Почему наши клиенты говорят, что заказать SEO у нас дешевле, чем не делать его?", a: "Потому что дешево = нерабочее. Мы экономим вам 300 000–500 000 ₽ в год за счёт точного трафика и аналитики. Наша цена окупается уже в первые 3-4 месяца работы." },
  { q: "Почему именно вы, а не другие агентства?", a: 'Мы не обещаем "позиции". Мы считаем деньги. И работаем с производствами по всей России — знаем ваш рынок, конкурентов и специфику продвижения по РФ.' },
  { q: "Когда будут первые результаты?", a: "Первые заявки — через 2-3 месяца. Стабильный поток лидов — через 4-6 месяцев. SEO — это не быстрая реклама, но эффект накапливается и работает долгосрочно." },
  { q: "Что, если не будет результата?", a: "С 4 месяца работы мы переходим на оплату за фактические лиды. Получили 50 заявок — платите за 50. Получили 10 — за 10. Нет лидов — нет оплаты. Это наша гарантия результата." },
  { q: "Сколько времени займет продвижение?", a: "SEO — долгосрочная стратегия. Минимальный срок работы — 6 месяцев. Оптимальный — 12 месяцев. За это время мы выведем вас в ТОП и настроим стабильный поток клиентов." },
  { q: "Можно ли совмещать SEO с контекстной рекламой?", a: "Не только можно, но и нужно! SEO дает качественный долгосрочный трафик, а реклама — быстрые результаты. Вместе они дают синергетический эффект и максимальную прибыль." },
  { q: "Что входит в стоимость продвижения?", a: "Полный комплекс: технический аудит, устранение ошибок, оптимизация контента, наращивание ссылочной массы, аналитика и отчеты. Никаких скрытых платежей — всё прозрачно." },
  { q: "Работаете ли вы с конкурентными нишами?", a: "Да, у нас есть опыт работы в самых конкурентных сферах: медицина, юриспруденция, строительство, автобизнес. Конкуренция — это вызов, который мы принимаем." },
];

const roiItems = [
  "Экспресс-аудит вашего сайта",
  "Анализ конкурентов в вашей нише",
  "Прогноз трафика на 12 месяцев",
  "Расчет количества лидов и продаж",
  "Точный ROI и срок окупаемости",
  "Персональные рекомендации",
];

const urgencyItems = [
  "Конкуренты каждый день усиливают позиции",
  "Стоимость рекламы растет на 15% каждый квартал",
  "Первые результаты SEO видны только через 2-3 месяца",
  "Чем раньше начнете, тем быстрее обгоните конкурентов",
];

/* ─── Roadmap helpers ─── */

function SeoScrollLine() {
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

const seoStepIcons = [
  <svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><circle cx="24" cy="24" r="14" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeDasharray="4 3"/><circle cx="24" cy="24" r="6" stroke="hsl(28,100%,50%)" strokeWidth="2"/><circle cx="24" cy="24" r="2" fill="hsl(28,100%,50%)"/></svg>,
  <svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><path d="M12 34L18 26L24 30L30 18L36 14" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="36" cy="14" r="2.5" fill="hsl(28,100%,50%)"/></svg>,
  <svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><rect x="14" y="14" width="20" height="20" rx="3" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><path d="M14 22H34" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><path d="M22 14V34" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/></svg>,
  <svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><path d="M16 32L20 20H28L32 32" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><line x1="18" y1="27" x2="30" y2="27" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/></svg>,
  <svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><circle cx="24" cy="20" r="6" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><path d="M18 28C14 30 12 34 14 36H34C36 34 34 30 30 28" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round"/></svg>,
  <svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><path d="M24 12V24L32 28" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="24" cy="24" r="14" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/></svg>,
  <svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><rect x="14" y="30" width="4" height="6" rx="1" fill="hsl(28,100%,50%)" opacity="0.4"/><rect x="21" y="24" width="4" height="12" rx="1" fill="hsl(28,100%,50%)" opacity="0.6"/><rect x="28" y="16" width="4" height="20" rx="1" fill="hsl(28,100%,50%)" opacity="0.8"/></svg>,
  <svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><path d="M16 16L32 32M32 16L16 32" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round"/><circle cx="24" cy="24" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeDasharray="4 3"/></svg>,
];

function SeoRoadmapStep({ step, index }: { step: typeof steps[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, x: -30 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: index * 0.12 }} className="roadmap-step">
      <div className="roadmap-rail">
        <motion.div className="roadmap-circle" initial={{ scale: 0 }} animate={isInView ? { scale: 1 } : {}} transition={{ duration: 0.4, delay: index * 0.12 + 0.1, type: "spring" }}>
          <div className="roadmap-step-icon">{seoStepIcons[index]}</div>
        </motion.div>
      </div>
      <div className="roadmap-content">
        <div className="glass-card card-padding">
          <div className="roadmap-step-number">0{index + 1}</div>
          <h3 className="roadmap-card-title">{step.title}</h3>
          <span className="seo-step-time" style={{ display: "inline-block", marginBottom: "0.5rem" }}>{step.time}</span>
          <p className="roadmap-card-desc">{step.desc}</p>
          <ul className="seo-step-items" style={{ marginTop: "0.75rem" }}>
            {step.items.map((item, j) => (
              <li key={j}><span className="seo-step-dot">·</span>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Carousel helpers ─── */

function SeoCasesNavArrows({ trackRef }: { trackRef: React.RefObject<HTMLDivElement> }) {
  const scroll = (dir: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = el.querySelector(".case-carousel-card")?.clientWidth || el.clientWidth * 0.3;
    const step = cardWidth + 24;
    if (dir === "right") {
      if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 20) el.scrollTo({ left: 0, behavior: "smooth" });
      else el.scrollBy({ left: step, behavior: "smooth" });
    } else {
      if (el.scrollLeft < 20) el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
      else el.scrollBy({ left: -step, behavior: "smooth" });
    }
  };
  return (
    <div className="cases-nav-arrows">
      <button className="cases-arrow" onClick={() => scroll("left")} aria-label="Назад">←</button>
      <button className="cases-arrow" onClick={() => scroll("right")} aria-label="Вперёд">→</button>
    </div>
  );
}

/* ─── Component ─── */

const SeoPage = () => {
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState({ name: "", phone: "", site: "" });
  const [formSent, setFormSent] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalFormData, setModalFormData] = useState({ name: "", phone: "", site: "" });
  const [modalSent, setModalSent] = useState(false);
  const casesTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = "SEO с оплатой за лиды для B2B-производителей | Расчёт прибыли до старта";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", "SEO-продвижение под ключ от Re:activno. 80% гарантии в договоре, ROI 300%, оплата за фактические лиды. Расчёт прибыли до старта.");
  }, []);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO_WEBHOOK_URL — подключить CRM/webhook
    setFormSent(true);
    setTimeout(() => setFormSent(false), 4000);
    setFormData({ name: "", phone: "", site: "" });
  };

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO_WEBHOOK_URL — подключить CRM/webhook
    setModalSent(true);
    setTimeout(() => { setModalSent(false); setModalOpen(false); }, 3000);
    setModalFormData({ name: "", phone: "", site: "" });
  };

  return (
    <div className="page-wrapper seo-page">
      {/* ── Header ── */}
      <SiteHeader
        variant="seo"
        navLinks={navAnchors}
        onCtaClick={() => setModalOpen(true)}
      />

      <main>
        {/* ── 1. Hero ── */}
        <section className="seo-hero section-padding" id="hero">
          <div className="section-inner">
            <AnimatedSection>
              <h1 className="seo-hero-title">
                SEO-продвижение под ключ. <span className="gradient-text">Только целевые заявки</span> от реальных заказчиков!
              </h1>
              <ul className="seo-hero-bullets">
                <li>SEO формула — превращаем поиск в деньги!</li>
                <li>Гарантируем результат: оплата за фактические лиды</li>
              </ul>
              <div className="stat-grid" style={{ marginBottom: "2.5rem" }}>
                {[
                  { val: "100%", label: "гарантии", sub: "в договоре" },
                  { val: "2%", label: "конверсия", sub: "Из посетителей в лиды" },
                  { val: "ROI 300%", label: "Окупаемость", sub: "Через 1 год работы" },
                ].map((s, i) => (
                  <div key={i} className="stat-card">
                    <div className="stat-value">{s.val}</div>
                    <div className="stat-label">{s.label}</div>
                    <div className="stat-sub">{s.sub}</div>
                  </div>
                ))}
              </div>
              <div className="seo-hero-ctas">
                <button onClick={() => scrollTo("solution")} className="btn-primary seo-btn-lg">Рассчитать окупаемость проекта</button>
                <a href="https://b2b.re-activno.ru/assets/docs/waranty-deal.pdf" target="_blank" rel="noopener noreferrer" className="seo-btn-outline">Ознакомиться с договором гарантий</a>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* ── 2. Проблемы ── */}
        <section className="section-padding section-alt-bg" id="problems">
          <div className="section-inner">
            <AnimatedSection>
              <h2 className="heading-lg">Знакомые <span className="gradient-text">проблемы?</span></h2>
              <p className="text-sub" style={{ marginBottom: "2.5rem" }}>95% компаний теряют клиентов из-за низких позиций в поиске</p>
            </AnimatedSection>
            <StaggerChildren className="grid-2col">
              {problems.map((p, i) => (
                <StaggerItem key={i}>
                  <div className="icon-card">
                    <h3 className="icon-card-title">{p.title}</h3>
                    <p className="icon-card-desc">{p.desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerChildren>
            <AnimatedSection>
              <div className="seo-urgency-inline">
                <p className="seo-urgency-title">Каждый день промедления стоит денег!</p>
                <p className="seo-urgency-sub">Пока вы думаете, конкуренты захватывают топ поисковой выдачи</p>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* ── 3. Процесс (roadmap style) ── */}
        <section className="section-padding" id="process">
          <div className="section-inner">
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Процесс</span>
              </div>
            </AnimatedSection>
            <AnimatedSection>
              <h2 className="heading-lg">Как мы <span className="gradient-text">работаем</span></h2>
              <p className="text-sub" style={{ marginBottom: "3rem" }}>8 этапов SEO-продвижения от аудита до лидерства в нише</p>
            </AnimatedSection>
            <div className="roadmap-wrapper">
              <SeoScrollLine />
              <div className="roadmap-steps-list">
                {steps.map((s, i) => (
                  <SeoRoadmapStep key={i} step={s} index={i} />
                ))}
              </div>
            </div>

            <AnimatedSection>
              <div className="seo-timelines-card glass-card" style={{ padding: "2rem", marginTop: "3rem" }}>
                <h3 className="seo-timelines-title">Средние сроки достижения результатов</h3>
                <div className="seo-timelines-grid">
                  {timelines.map((t, i) => (
                    <div key={i} className="seo-timeline-item">
                      <span className="seo-timeline-label">{t.label}</span>
                      <span className="seo-timeline-value">{t.time}</span>
                    </div>
                  ))}
                </div>
                <div className="seo-timelines-ctas">
                  <button onClick={() => setModalOpen(true)} className="btn-primary">Обсудить проект</button>
                  <button onClick={() => scrollTo("solution")} className="seo-btn-outline">Получить аудит бесплатно</button>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* ── 4. Пакеты ── */}
        <section className="section-padding section-alt-bg">
          <div className="section-inner">
            <AnimatedSection>
              <h2 className="heading-lg">Пакеты <span className="gradient-text">продвижения</span></h2>
              <p className="text-sub" style={{ marginBottom: "2.5rem" }}>Выберите оптимальный пакет для вашего бизнеса</p>
            </AnimatedSection>
            <StaggerChildren className="grid-3col">
              {tariffs.map((t, i) => (
                <StaggerItem key={i}>
                  <div className="seo-tariff-card glass-card">
                    <div className="seo-tariff-head">
                      <h3 className="seo-tariff-name">{t.name}</h3>
                      <p className="seo-tariff-sub">{t.subtitle}</p>
                      <p className="seo-tariff-price">
                        от <span className="seo-price-new">{t.price}</span> {t.currency}
                      </p>
                    </div>
                    <ul className="seo-tariff-items">
                      {t.items.map((item, j) => (
                        <li key={j}><span className="seo-check">✓</span>{item}</li>
                      ))}
                    </ul>
                    <p className="seo-tariff-result">{t.result}</p>
                    <button onClick={() => scrollTo("solution")} className="btn-primary btn-primary-full">Выбрать пакет</button>
                  </div>
                </StaggerItem>
              ))}
            </StaggerChildren>

          </div>
        </section>

        {/* ── 5. Кейсы (carousel) ── */}
        <section className="section-padding" id="cases">
          <div className="section-inner">
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Кейсы</span>
              </div>
            </AnimatedSection>
            <AnimatedSection>
              <div className="cases-header-row">
                <h2 className="heading-lg">Реальные <span className="gradient-text">результаты</span> наших клиентов</h2>
                <SeoCasesNavArrows trackRef={casesTrackRef} />
              </div>
            </AnimatedSection>
            <div className="cases-carousel-track" ref={casesTrackRef}>
              {cases.map((c, i) => (
                <div key={i} className="glass-card case-carousel-card card-padding">
                  <h3 className="seo-case-name">{c.name}</h3>
                  <p className="seo-case-desc">{c.desc}</p>
                  <p className="seo-case-highlight">{c.highlight}</p>
                  <div className="seo-case-metrics">
                    {c.metrics.map((m, j) => (
                      <div key={j} className="seo-case-metric">
                        <span className="seo-metric-val">{m.value}</span>
                        <span className="seo-metric-label">{m.label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="seo-case-actions">
                    <button onClick={() => setModalOpen(true)} className="seo-btn-outline seo-btn-sm">Получить подобный результат</button>
                    <a href={c.file} target="_blank" rel="noopener noreferrer" className="seo-btn-outline seo-btn-sm">Скачать детальный кейс</a>
                  </div>
                </div>
              ))}
            </div>
            <div className="cases-bottom-arrows">
              <SeoCasesNavArrows trackRef={casesTrackRef} />
            </div>
            <div style={{ textAlign: "center", marginTop: "2rem" }}>
              <a href="https://b2b.re-activno.ru/assets/docs/cases.zip" target="_blank" rel="noopener noreferrer" className="btn-primary">Получить готовые кейсы</a>
            </div>
          </div>
        </section>

        {/* ── 6. Достижения / О нас ── */}
        <section className="section-padding section-alt-bg" id="about">
          <div className="section-inner">
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">О нас</span>
              </div>
            </AnimatedSection>
            <AnimatedSection>
              <h2 className="heading-lg">Наши <span className="gradient-text">достижения</span></h2>
              <p className="text-sub" style={{ marginBottom: "2.5rem" }}>Мы не просто делаем SEO — мы растим ваш бизнес</p>
            </AnimatedSection>
            <div className="stat-grid" style={{ marginBottom: "2.5rem" }}>
              {achievements.map((a, i) => (
                <div key={i} className="stat-card">
                  <div className="stat-value">{a.value}</div>
                  <div className="stat-label">{a.label}</div>
                </div>
              ))}
            </div>
            <StaggerChildren className="grid-3col">
              {[
                { title: "Математический подход", desc: "Не обещания, а расчеты. Прогнозируем результат с точностью до копейки", icon: <svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><path d="M12 34L18 26L24 30L30 18L36 14" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="36" cy="14" r="2.5" fill="hsl(28,100%,50%)"/></svg> },
                { title: "Быстрый старт", desc: "Начинаем работу в день подписания договора, первые результаты через 2-3 месяца", icon: <svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><path d="M24 12V24L32 28" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="24" cy="24" r="14" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><circle cx="24" cy="24" r="2" fill="hsl(28,100%,50%)"/></svg> },
                { title: "Оплата за результат", desc: "С 4 месяца — платите только за фактические лиды. Нет лидов — нет оплаты", icon: <svg viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/><rect x="14" y="30" width="4" height="6" rx="1" fill="hsl(28,100%,50%)" opacity="0.4"/><rect x="21" y="24" width="4" height="12" rx="1" fill="hsl(28,100%,50%)" opacity="0.6"/><rect x="28" y="16" width="4" height="20" rx="1" fill="hsl(28,100%,50%)" opacity="0.8"/></svg> },
              ].map((c, i) => (
                <StaggerItem key={i}>
                  <div className="icon-card">
                    <motion.div className="icon-card-icon" whileHover={{ scale: 1.1, rotate: 5 }}>{c.icon}</motion.div>
                    <h3 className="icon-card-title">{c.title}</h3>
                    <p className="icon-card-desc">{c.desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerChildren>
          </div>
        </section>

        {/* ── 7. Персона ── */}
        <section className="section-padding">
          <div className="section-inner">
            <AnimatedSection>
              <h2 className="heading-lg">Знакомьтесь: <span className="gradient-text">Руководитель SEO отдела</span></h2>
            </AnimatedSection>
            <div className="seo-persona-grid">
              <div className="seo-persona-info">
                <AnimatedSection>
                  <p className="text-sub">Лично отвечает за результат каждого проекта</p>
                  <h3 className="seo-persona-subtitle">Персональная гарантия:</h3>
                  <p className="icon-card-desc">Анастасия лично курирует каждый проект и гарантирует достижение заявленных KPI. Если результат не достигнут — переходим на оплату только за фактические лиды.</p>
                  <h3 className="seo-persona-subtitle" style={{ marginTop: "1.5rem" }}>Экспертиза:</h3>
                  <ul className="seo-expertise-list">
                    {expertise.map((e, i) => (
                      <li key={i}><span className="seo-check">✓</span>{e}</li>
                    ))}
                  </ul>
                  <div className="seo-persona-ctas">
                    <a href="https://t.me/Reactivno_am" target="_blank" rel="noopener noreferrer" className="btn-primary">Написать в Telegram</a>
                    <a href="tel:+78412461415" className="seo-btn-outline">Позвонить лично</a>
                  </div>
                </AnimatedSection>
              </div>
              <div className="seo-persona-photo-col">
                <AnimatedSection>
                  <div className="seo-persona-photo-wrap">
                    <img src="/images/team/anastasiya.webp" alt="Анастасия Платонова — Руководитель SEO отдела" className="seo-persona-photo" loading="lazy" />
                  </div>
                  <p className="seo-persona-name">Анастасия Платонова</p>
                  <p className="seo-persona-role">Руководитель отдела</p>
                  <blockquote className="seo-persona-quote">
                    «Мой подход — это математика, а не обещания. Каждый проект начинается с точного расчета ROI и заканчивается превышением плановых показателей.»
                  </blockquote>
                </AnimatedSection>
              </div>
            </div>
          </div>
        </section>

        {/* ── 8. Отзывы ── */}
        <section className="section-padding section-alt-bg">
          <div className="section-inner">
            <AnimatedSection>
              <h2 className="heading-lg">Отзывы <span className="gradient-text">клиентов</span></h2>
              <p className="text-sub" style={{ marginBottom: "2.5rem" }}>Выберите оптимальный пакет для вашего бизнеса</p>
            </AnimatedSection>
            <StaggerChildren className="grid-3col">
              {reviews.map((r, i) => (
                <StaggerItem key={i}>
                  <div className="seo-review-card glass-card">
                    <h3 className="seo-review-name">{r.name}</h3>
                    <p className="seo-review-role">{r.role}</p>
                    <blockquote className="seo-review-text">{r.text}</blockquote>
                    <span className="seo-review-badge">{r.badge}</span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerChildren>
          </div>
        </section>

        {/* ── 9. FAQ ── */}
        <section className="section-padding">
          <div className="section-inner" style={{ maxWidth: "56rem" }}>
            <AnimatedSection>
              <h2 className="heading-lg">Частые <span className="gradient-text">вопросы?</span></h2>
            </AnimatedSection>
            <div className="seo-faq-list">
              {faqData.map((f, i) => (
                <div key={i} className={`seo-faq-item ${openFaq === i ? "seo-faq-item--open" : ""}`}>
                  <button className="seo-faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i}>
                    <span>{f.q}</span>
                    <span className="seo-faq-chevron">{openFaq === i ? "−" : "+"}</span>
                  </button>
                  <AnimatePresence>
                    {openFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="seo-faq-a-wrap"
                      >
                        <p className="seo-faq-a">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
            <AnimatedSection>
              <div className="seo-faq-footer">
                <p>Остались вопросы?</p>
                <p className="text-muted">Получите бесплатную консультацию по телефону</p>
                <a href="tel:+78412461415" className="seo-faq-phone">8 841 246 14 15</a>
              </div>
            </AnimatedSection>
          </div>
        </section>



        {/* ── 12. Footer / Контакты ── */}
        <section className="section-padding section-alt-bg">
          <div className="section-inner" style={{ maxWidth: "56rem", textAlign: "center" }}>
            <AnimatedSection>
              <h2 className="heading-lg">Готовы к <span className="gradient-text">результату?</span></h2>
              <p className="text-sub" style={{ marginBottom: "2rem", marginLeft: "auto", marginRight: "auto" }}>Выберите удобный способ связи:</p>
              <div className="seo-final-contacts">
                <a href="tel:+78412461415" className="seo-final-contact glass-card">
                  <span className="seo-final-contact-label">Позвонить</span>
                  <span className="seo-final-contact-value">8 841 246 14 15</span>
                </a>
                <a href="https://t.me/Reactivno_am" target="_blank" rel="noopener noreferrer" className="seo-final-contact glass-card">
                  <span className="seo-final-contact-label">Telegram</span>
                  <span className="seo-final-contact-value">@Reactivno_am</span>
                </a>
                <a href="mailto:info@re-activno.ru" className="seo-final-contact glass-card">
                  <span className="seo-final-contact-label">Email</span>
                  <span className="seo-final-contact-value">info@re-activno.ru</span>
                </a>
              </div>
            </AnimatedSection>
          </div>
        </section>
      </main>

      <SiteFooter />

      {/* ── Modal: Обсудить проект ── */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            className="seo-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              className="seo-modal glass-card"
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ duration: 0.25 }}
              onClick={e => e.stopPropagation()}
            >
              <button className="seo-modal-close" onClick={() => setModalOpen(false)} aria-label="Закрыть">×</button>
              <h3 className="seo-modal-title">Обсудить проект</h3>
              <p className="seo-modal-desc">Оставьте заявку — мы свяжемся с вами и подберём оптимальную стратегию продвижения</p>
              <form onSubmit={handleModalSubmit} className="seo-modal-form">
                <input type="text" placeholder="Имя *" required value={modalFormData.name} onChange={e => setModalFormData(p => ({ ...p, name: e.target.value }))} className="form-input" />
                <input type="text" placeholder="Телефон *" required value={modalFormData.phone} onChange={e => setModalFormData(p => ({ ...p, phone: e.target.value }))} className="form-input" />
                <input type="text" placeholder="Ссылка на сайт" value={modalFormData.site} onChange={e => setModalFormData(p => ({ ...p, site: e.target.value }))} className="form-input" />
                <button type="submit" className="btn-primary btn-primary-full">{modalSent ? "✓ Отправлено!" : "Отправить заявку"}</button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SeoPage;
