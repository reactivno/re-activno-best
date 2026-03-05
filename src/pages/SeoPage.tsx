import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { AnimatedSection, StaggerChildren, StaggerItem } from "@/components/AnimatedSection";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

/* ─── Data ─── */

const navAnchors = [
  { href: "#problems", label: "Проблемы" },
  { href: "#why", label: "Почему не работает" },
  { href: "#approach", label: "Подход" },
  { href: "#cases", label: "Кейсы" },
  { href: "#faq", label: "FAQ" },
];

const problems = [
  { title: "Лидов мало", desc: "Сайт есть, SEO вроде делается, но заявок почти нет." },
  { title: "Лиды дорогие", desc: "Трафик растёт, но экономика канала не сходится." },
  { title: "Работает только один канал", desc: "Контекст или Авито дают заявки, но для роста этого недостаточно." },
  { title: "Подрядчик делает \"по списку\"", desc: "Работы ведутся, но роста бизнеса не происходит." },
  { title: "Сайт не приносит клиентов", desc: "Красивый сайт есть, но поисковый трафик не растёт." },
  { title: "Конкуренты растут быстрее", desc: "Они получают заявки из поиска, а ваш сайт остаётся внизу выдачи." },
];

const whyReasons = [
  { title: "Нет структуры под поисковый спрос", desc: "Семантика не превращена в страницы сайта. В результате сайт просто не может ранжироваться." },
  { title: "Сайт технически не готов", desc: "Ошибки индексации, дубли страниц, медленная загрузка, неправильная архитектура каталога." },
  { title: "Нет аналитики", desc: "Невозможно понять: какой трафик приносит заявки и какие страницы работают." },
  { title: "Сайт не конвертирует трафик", desc: "Трафик есть, но посетители не становятся клиентами." },
];

const approachSteps = [
  {
    step: "Шаг 1", title: "Диагностика",
    desc: "Анализируем нишу, спрос, конкурентов, структуру сайта и аналитику.",
    items: ["Потенциал трафика", "Возможное количество заявок", "Ограничения роста"],
    itemsLabel: "Определяем:",
  },
  {
    step: "Шаг 2", title: "Фундамент",
    desc: "Готовим сайт к росту:",
    items: ["Исправляем технические ошибки", "Создаём структуру страниц под спрос", "Внедряем аналитику и цели"],
  },
  {
    step: "Шаг 3", title: "Рост",
    desc: "Развиваем сайт как канал продаж:",
    items: ["Расширяем семантику", "Создаём новые страницы", "Усиливаем коммерческие факторы", "Наращиваем авторитет сайта"],
  },
];

const deliverables = [
  { title: "SEO-стратегию", desc: "План развития сайта и роста трафика на 6–12 месяцев." },
  { title: "Техническое SEO", desc: "Исправление всех ошибок, которые мешают росту позиций." },
  { title: "Структуру сайта под спрос", desc: "Создаём страницы, которые ищут ваши клиенты." },
  { title: "Контент и страницы", desc: "Категории, услуги, статьи и посадочные страницы." },
  { title: "Аналитику", desc: "Отслеживаем трафик, заявки и эффективность канала." },
  { title: "Рост заявок", desc: "SEO становится управляемым каналом привлечения клиентов." },
];

const cases = [
  {
    name: "Производство видеорегистраторов",
    task: "Перевести продажи с выставок в управляемый канал привлечения клиентов.",
    found: "Каналы были настроены, но стратегия распределения бюджета и структура сайта не позволяли получать дешёвые лиды.",
    did: ["Переработали структуру сайта", "Изменили стратегию продвижения", "Перераспределили бюджеты каналов"],
    result: "Тот же объём лидов при бюджете в 1,5 раза меньше, после чего масштабировали канал.",
  },
  {
    name: "Аренда кабинок",
    task: "Получать крупных клиентов, а не мелкие заказы.",
    found: "Основной поток клиентов приходил с Авито. Крупные компании уходили к конкурентам через сайты.",
    did: ["Внедрили сквозную аналитику", "Запустили рекламу и SEO", "Усилили сайт"],
    result: "Начали получать крупные заказы и заявки даже вне сезона.",
  },
  {
    name: "Производство медицинской одежды",
    task: "Начать SEO-продвижение.",
    found: "Сайт был красивым, но технически не готовым к SEO. Каталог реализован через GET-параметры и не индексировался.",
    did: ["Переделали структуру каталога", "Внедрили SEO-архитектуру страниц", "Подготовили сайт к продвижению"],
    result: "Сайт стал технически готовым к масштабируемому SEO.",
  },
];

const forWhom = [
  { title: "Производственным компаниям", desc: "Чтобы получать заявки из поиска и не зависеть только от выставок." },
  { title: "E-commerce", desc: "Чтобы увеличивать продажи через категории и карточки товаров." },
  { title: "Компании услуг", desc: "Чтобы получать стабильный поток заявок." },
];

const trustReasons = [
  { title: "Сначала считаем экономику", desc: "Перед запуском оцениваем потенциал SEO." },
  { title: "Делаем сайт под SEO", desc: "Мы не только продвигаем, но и дорабатываем сайт." },
  { title: "Работаем на результат", desc: "Фокус на заявках и продажах, а не только на позициях." },
  { title: "Прозрачная аналитика", desc: "Клиент понимает, какой результат приносит SEO." },
];

const workFormat = [
  { period: "1 месяц", desc: "Диагностика, стратегия, технические работы." },
  { period: "2–4 месяц", desc: "Рост трафика и запуск новых страниц." },
  { period: "4–6 месяц", desc: "Рост позиций и увеличение заявок." },
];

const faqData = [
  { q: "Когда ждать первые результаты SEO?", a: "Обычно первые результаты появляются через 3–4 месяца, но точные сроки зависят от ниши и состояния сайта." },
  { q: "Что если сайт не готов к SEO?", a: "Мы дорабатываем структуру сайта и техническую часть." },
  { q: "Есть ли кейсы в моей нише?", a: "Даже если нет прямого кейса, мы анализируем конкурентов и спрос." },
  { q: "Сколько стоит SEO?", a: "Стоимость зависит от ниши, конкуренции и состояния сайта. Точная оценка делается после диагностики." },
];

/* ─── Component ─── */

const SeoPage = () => {
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "", site: "" });
  const [formSent, setFormSent] = useState(false);

  useEffect(() => {
    document.title = "SEO-продвижение, которое приносит заявки и продажи | Re:activno";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", "SEO как канал продаж для производства, e-commerce и компаний услуг. Считаем экономику, строим стратегию роста, приводим заявки.");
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
    setFormSent(true);
    setTimeout(() => setFormSent(false), 4000);
    setFormData({ name: "", phone: "", site: "" });
  };

  return (
    <div className="page-wrapper seo-page">
      <SiteHeader variant="seo" navLinks={navAnchors} onCtaClick={() => scrollTo("cta-final")} />

      <main>
        {/* ── 1. Hero ── */}
        <section className="seo-hero section-padding" id="hero">
          <div className="section-inner">
            <AnimatedSection>
              <h1 className="seo-hero-title">
                SEO-продвижение, которое приносит <span className="gradient-text">заявки и продажи</span>
              </h1>
              <p className="text-sub" style={{ marginBottom: "2rem", maxWidth: "48rem" }}>
                Выстраиваем SEO как канал продаж для производства, e-commerce и компаний услуг.
                Сначала считаем экономику и потенциал спроса, потом строим стратегию роста.
              </p>
              <ul className="seo-hero-bullets">
                <li>Рассчитываем, сколько заявок может приносить SEO</li>
                <li>Находим, где сайт теряет трафик и клиентов</li>
                <li>Дорабатываем сайт под SEO и конверсию</li>
                <li>Настраиваем аналитику и управляем ростом</li>
              </ul>
              <div className="seo-hero-ctas" style={{ marginBottom: "1.5rem" }}>
                <button onClick={() => scrollTo("cta-final")} className="btn-primary seo-btn-lg">
                  Получить диагностику SEO и план роста
                </button>
              </div>
              <div className="seo-hero-under-cta">
                <p className="text-muted" style={{ fontSize: "0.95rem", lineHeight: 1.7 }}>
                  За 15–20 минут покажем:<br />
                  — есть ли потенциал SEO в вашей нише<br />
                  — что мешает получать заявки сейчас<br />
                  — какие шаги дадут рост
                </p>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* ── 2. Узнавание проблемы ── */}
        <section className="section-padding section-alt-bg" id="problems">
          <div className="section-inner">
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Проблемы</span>
              </div>
              <h2 className="heading-lg">Если у вас так — SEO <span className="gradient-text">не будет приносить заявки</span></h2>
            </AnimatedSection>
            <StaggerChildren className="grid-3col">
              {problems.map((p, i) => (
                <StaggerItem key={i}>
                  <div className="glass-card card-padding">
                    <h3 className="cause-title">{p.title}</h3>
                    <p className="cause-desc">{p.desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerChildren>
          </div>
        </section>

        {/* ── 3. Почему SEO не работает ── */}
        <section className="section-padding" id="why">
          <div className="section-inner">
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Почему не работает</span>
              </div>
              <h2 className="heading-lg">В большинстве случаев <span className="gradient-text">проблема не в SEO</span></h2>
              <p className="text-sub" style={{ marginBottom: "2.5rem" }}>Рост трафика и заявок блокируют фундаментальные ошибки.</p>
            </AnimatedSection>
            <StaggerChildren className="stack stack-6">
              {whyReasons.map((r, i) => (
                <StaggerItem key={i}>
                  <div className="glass-card card-padding">
                    <div className="card-row">
                      <span className="cause-number">0{i + 1}</span>
                      <div>
                        <h3 className="cause-title">{r.title}</h3>
                        <p className="cause-desc">{r.desc}</p>
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerChildren>
            <AnimatedSection>
              <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
                <button onClick={() => scrollTo("cta-final")} className="btn-primary">Получить диагностику SEO</button>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* ── 4. Наш подход ── */}
        <section className="section-padding section-alt-bg" id="approach">
          <div className="section-inner">
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Подход</span>
              </div>
              <h2 className="heading-lg">Как мы строим SEO, которое <span className="gradient-text">приносит продажи</span></h2>
            </AnimatedSection>
            <StaggerChildren className="stack stack-6">
              {approachSteps.map((s, i) => (
                <StaggerItem key={i}>
                  <div className="glass-card card-padding">
                    <div className="card-row">
                      <span className="cause-number" style={{ minWidth: "3rem" }}>{s.step}</span>
                      <div>
                        <h3 className="cause-title">{s.title}</h3>
                        <p className="cause-desc">{s.desc}</p>
                        {s.itemsLabel && <p className="cause-desc" style={{ marginTop: "0.5rem", color: "hsl(var(--foreground))" }}>{s.itemsLabel}</p>}
                        <ul className="seo-step-items" style={{ marginTop: "0.5rem" }}>
                          {s.items.map((item, j) => (
                            <li key={j}><span className="seo-step-dot">·</span>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerChildren>
          </div>
        </section>

        {/* ── 5. Что получает клиент ── */}
        <section className="section-padding">
          <div className="section-inner">
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Результат</span>
              </div>
              <h2 className="heading-lg">Что вы получаете <span className="gradient-text">в работе с нами</span></h2>
            </AnimatedSection>
            <StaggerChildren className="grid-3col">
              {deliverables.map((d, i) => (
                <StaggerItem key={i}>
                  <div className="glass-card card-padding">
                    <h3 className="cause-title">{d.title}</h3>
                    <p className="cause-desc">{d.desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerChildren>
          </div>
        </section>

        {/* ── 6. Кейсы ── */}
        <section className="section-padding section-alt-bg" id="cases">
          <div className="section-inner">
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Кейсы</span>
              </div>
              <h2 className="heading-lg">Результаты <span className="gradient-text">клиентов</span></h2>
            </AnimatedSection>
            <StaggerChildren className="stack stack-6">
              {cases.map((c, i) => (
                <StaggerItem key={i}>
                  <div className="glass-card card-padding">
                    <h3 className="cause-title" style={{ fontSize: "1.25rem", marginBottom: "1rem" }}>{c.name}</h3>
                    <div className="seo-case-grid">
                      <div>
                        <p className="seo-case-label">Задача</p>
                        <p className="cause-desc">{c.task}</p>
                      </div>
                      <div>
                        <p className="seo-case-label">Что обнаружили</p>
                        <p className="cause-desc">{c.found}</p>
                      </div>
                      <div>
                        <p className="seo-case-label">Что сделали</p>
                        <ul className="seo-step-items">
                          {c.did.map((item, j) => (
                            <li key={j}><span className="seo-step-dot">·</span>{item}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="seo-case-label">Результат</p>
                        <p className="cause-desc" style={{ color: "hsl(var(--primary))", fontWeight: 600 }}>{c.result}</p>
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerChildren>
          </div>
        </section>

        {/* ── 7. Для кого подходит ── */}
        <section className="section-padding">
          <div className="section-inner">
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Для кого</span>
              </div>
              <h2 className="heading-lg">Кому подходит <span className="gradient-text">наше SEO</span></h2>
            </AnimatedSection>
            <StaggerChildren className="grid-3col">
              {forWhom.map((f, i) => (
                <StaggerItem key={i}>
                  <div className="glass-card card-padding">
                    <h3 className="cause-title">{f.title}</h3>
                    <p className="cause-desc">{f.desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerChildren>
            <AnimatedSection>
              <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
                <button onClick={() => scrollTo("cta-final")} className="btn-primary">Обсудить ваш проект</button>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* ── 8. Почему нам доверяют ── */}
        <section className="section-padding section-alt-bg">
          <div className="section-inner">
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Доверие</span>
              </div>
              <h2 className="heading-lg">Почему компании <span className="gradient-text">выбирают нас</span></h2>
            </AnimatedSection>
            <StaggerChildren className="grid-2col">
              {trustReasons.map((t, i) => (
                <StaggerItem key={i}>
                  <div className="glass-card card-padding">
                    <h3 className="cause-title">{t.title}</h3>
                    <p className="cause-desc">{t.desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerChildren>
          </div>
        </section>

        {/* ── 9. Формат работы ── */}
        <section className="section-padding">
          <div className="section-inner">
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Формат</span>
              </div>
              <h2 className="heading-lg">Как строится <span className="gradient-text">работа</span></h2>
            </AnimatedSection>
            <StaggerChildren className="grid-3col">
              {workFormat.map((w, i) => (
                <StaggerItem key={i}>
                  <div className="glass-card card-padding" style={{ textAlign: "center" }}>
                    <h3 className="cause-title gradient-text" style={{ fontSize: "1.5rem", marginBottom: "0.75rem" }}>{w.period}</h3>
                    <p className="cause-desc">{w.desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerChildren>
          </div>
        </section>

        {/* ── 10. FAQ ── */}
        <section className="section-padding section-alt-bg" id="faq">
          <div className="section-inner" style={{ maxWidth: "48rem" }}>
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">FAQ</span>
              </div>
              <h2 className="heading-lg">Частые <span className="gradient-text">вопросы</span></h2>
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

        {/* ── 11. Финальный CTA ── */}
        <section className="section-padding section-relative" id="cta-final">
          <div className="section-inner" style={{ maxWidth: "48rem", textAlign: "center" }}>
            <AnimatedSection>
              <h2 className="heading-lg">Получите диагностику SEO <span className="gradient-text">и план роста</span></h2>
              <p className="text-sub" style={{ marginBottom: "2rem" }}>
                Покажем:
              </p>
              <ul className="seo-hero-bullets" style={{ textAlign: "left", display: "inline-block", marginBottom: "2.5rem" }}>
                <li>Потенциал SEO в вашей нише</li>
                <li>Главное ограничение роста</li>
                <li>План развития канала</li>
              </ul>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <form onSubmit={handleSubmit} className="glass-card card-padding">
                <div className="form-stack">
                  <input
                    type="text"
                    placeholder="Ваше имя"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="form-input"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Телефон или Telegram"
                    value={formData.phone}
                    onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                    className="form-input"
                    required
                  />
                  <input
                    type="text"
                    placeholder="Сайт"
                    value={formData.site}
                    onChange={(e) => setFormData(prev => ({ ...prev, site: e.target.value }))}
                    className="form-input"
                  />
                  {formSent ? (
                    <div className="seo-form-success">Спасибо! Мы свяжемся с вами.</div>
                  ) : (
                    <motion.button type="submit" className="btn-primary btn-primary-full" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      Получить диагностику <span className="animate-bounce-arrow">→</span>
                    </motion.button>
                  )}
                </div>
              </form>
            </AnimatedSection>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
};

export default SeoPage;
