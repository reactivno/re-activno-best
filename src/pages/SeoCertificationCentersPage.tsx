import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useReveal, useCountUp } from "@/hooks/use-reveal";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import BitrixForm from "@/components/BitrixForm";

const anastasiyaPhoto = "/images/team/anastasiya.webp";
const antonPhoto = "/images/team/anton.jpg";
const elenaPhoto = "/images/team/elena.png";
const yaroslavPhoto = "/images/team/yaroslav.webp";

// Popup form triggered by CTA button clicks
const B24_CLICK_FORM = "click/240/uwbjjg";
const B24_CLICK_LOADER = "https://cdn-ru.bitrix24.ru/b2952919/crm/form/loader_240.js";
// Inline form embedded inside the "Экспертный разбор" block
const B24_INLINE_FORM = "inline/248/bz3cwa";
const B24_INLINE_LOADER = "https://cdn-ru.bitrix24.ru/b2952919/crm/form/loader_248.js";

function Bitrix24Button({ children, className, form = B24_CLICK_FORM, loader = B24_CLICK_LOADER }: { children: ReactNode; className: string; form?: string; loader?: string }) {
  return (
    <>
      <BitrixForm src={loader} data={form} />
      <button type="button" data-b24-form={form} data-skip-moving="true" className={className}>
        {children}
      </button>
    </>
  );
}

function Bitrix24InlineForm() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const container = ref.current;
    if (!container || container.querySelector("script[data-b24-form]")) return;
    const script = document.createElement("script");
    script.setAttribute("data-b24-form", B24_INLINE_FORM);
    script.setAttribute("data-skip-moving", "true");
    script.async = true;
    script.src = `${B24_INLINE_LOADER}?${(Date.now() / 180000) | 0}`;
    container.appendChild(script);
  }, []);
  return (
    <div ref={ref} className="w-full bg-surface ring-1 ring-white/10 rounded-2xl p-3 md:p-4 overflow-hidden">
      <div className="b24-form-inline" data-b24-form={B24_INLINE_FORM} />
    </div>
  );
}

/* ============ Reveal ============ */
function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const { ref, shown } = useReveal();
  return (
    <div ref={ref} className={`reveal ${shown ? "reveal-in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/* ============ Section shell ============ */
function Section({ id, tag, title, children }: { id: string; tag: string; title: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="py-12 md:py-20 px-4 md:px-6 bg-navy">
      <div className="max-w-[1600px] mx-auto">
        <Reveal>
          <div className="mb-14 md:mb-20">
            <span className="inline-flex items-center gap-2 text-[11px] md:text-xs font-mono uppercase tracking-[0.25em] text-orange mb-6">
              <span className="w-4 h-px bg-orange" aria-hidden="true" />
              {tag}
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter leading-[0.98] text-balance">
              {title}
            </h2>
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}

/* ============ 1. Hero ============ */
function Hero() {
  return (
    <section id="hero" className="relative pt-[64px] md:pt-[72px] bg-navy overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-orange/10 rounded-full blur-3xl pointer-events-none" />
      <div className="relative max-w-[1600px] mx-auto px-4 md:px-6 py-12 md:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="space-y-6 md:space-y-8">
            <Reveal>
              <div className="inline-flex items-center gap-2 text-[11px] md:text-xs font-mono uppercase tracking-[0.25em] text-orange">
                <span className="size-2 bg-orange animate-pulse" aria-hidden="true" />
                Поисковая оптимизация (SEO) для сертификационных центров
              </div>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black uppercase tracking-tighter leading-[0.98] text-balance">
                Привлекайте больше заявок на <span className="text-orange">сертификацию</span> и аудит
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="text-base md:text-lg text-offwhite/80 leading-relaxed max-w-3xl text-balance">
                SEO для центров по сертификации, лабораторий и консалтинговых компаний. Строим видимость по запросам предпринимателей, которые ищут где оформить сертификат соответствия, декларацию, технический регламент или пройти аудит.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <Bitrix24Button className="btn-orange inline-flex items-center gap-2 group">
                  <span>Рассчитать потенциал проекта</span>
                  <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
                </Bitrix24Button>
                <span className="text-[11px] font-mono uppercase tracking-widest text-offwhite/50">Без обязательств · 3 минуты</span>
              </div>
            </Reveal>
          </div>
          <Reveal delay={200} className="relative">
            <HeroDashboard />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function HeroDashboard() {
  return (
    <div className="relative bg-surface ring-1 ring-white/10 rounded-2xl p-5 md:p-7 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="relative">
        <div className="flex items-center justify-between mb-6">
          <div className="text-xs font-mono uppercase tracking-widest text-offwhite/50">Прогноз роста</div>
          <div className="flex gap-2">
            <span className="h-2 w-2 rounded-full bg-orange" />
            <span className="h-2 w-2 rounded-full bg-offwhite/20" />
            <span className="h-2 w-2 rounded-full bg-offwhite/20" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <HeroMetric label="Текущий трафик" value={1240} suffix="" />
          <HeroMetric label="Потенциал роста" value={3200} suffix="" />
          <HeroMetric label="Прогноз заявок / мес" value={86} suffix="" />
        </div>
        <div className="space-y-3">
          {["Оформление сертификата соответствия", "Декларация о соответствии ТР ТС", "Сертификат ISO 9001", "Аудит производства"].map((q) => (
            <div key={q} className="flex items-center justify-between gap-3 text-sm py-2 border-b border-white/5 last:border-b-0">
              <span className="text-offwhite/80">{q}</span>
              <span className="text-orange font-mono text-xs">+рост</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function HeroMetric({ label, value, suffix }: { label: string; value: number; suffix: string }) {
  const count = useCountUp(value, { duration: 1500 });
  return (
    <div className="bg-navy-deep ring-1 ring-white/10 rounded-xl p-4">
      <div className="text-[10px] font-mono uppercase tracking-widest text-offwhite/50 mb-2">{label}</div>
      <div className="text-2xl md:text-3xl font-black tracking-tight">
        {Math.round(count).toLocaleString("ru-RU")}
        {suffix}
      </div>
    </div>
  );
}

/* ============ 2. For whom ============ */
function ForWhom() {
  const segments = [
    { title: "Центры сертификации", desc: "Продвижение основных услуг: добровольные и обязательные сертификаты, декларации, отказные письма." },
    { title: "Испытательные лаборатории", desc: "Привлечение заявок на испытания продукции, протоколы и экспертизы для разных отраслей." },
    { title: "Консалтинг по ТР ТС / ЕАЭС", desc: "SEO под сложные темы: технические регламенты, классификация продукции, маркировка." },
    { title: "Аудиторы и эксперты", desc: "Видимость по аудиту производства, сертификации систем менеджмента, оценке поставщиков." },
    { title: "Региональные представительства", desc: "Локальное продвижение в городах присутствия: «сертификация в Москве», «декларация в Самаре»." },
    { title: "Нишевые агентства", desc: "Продвижение узких услуг: сертификация для пищевой промышленности, медизделий, косметики, техники." },
  ];
  return (
    <Section id="for-whom" tag="Для кого" title="Кому подходит SEO для сертификационных центров">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {segments.map((s, i) => (
          <Reveal key={s.title} delay={i * 80}>
            <article className="h-full bg-surface ring-1 ring-white/10 rounded-2xl p-6 hover:ring-orange/40 transition-colors">
              <h3 className="text-lg font-bold tracking-tight mb-3">{s.title}</h3>
              <p className="text-sm text-offwhite/70 leading-relaxed">{s.desc}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ============ 3. Problem ============ */
function Problem() {
  const problems = [
    { title: "Клиенты не находят вас в поиске", desc: "Запросы «сертификат соответствия», «декларация ТР ТС» и «ISO 9001» дают конкурентам, а не вам. Сайт не виден по высококонверсионным коммерческим фразам." },
    { title: "Трафик есть, но заявок мало", desc: "Посетители не понимают, что конкретно вы делаете, какой документ им нужен и сколько это стоит. Страницы не отвечают на реальные вопросы бизнеса." },
    { title: "Сложная тематика без простых объяснений", desc: "Техническая терминология отпугивает предпринимателей. Контент написан для экспертов, а не для заказчиков, которые плохо разбираются в регламенте." },
  ];
  return (
    <Section id="problem" tag="Проблема" title="Почему теряется спрос на услуги сертификации">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {problems.map((p, i) => (
          <Reveal key={p.title} delay={i * 100}>
            <div className="h-full bg-navy-deep ring-1 ring-white/10 rounded-2xl p-6 md:p-8">
              <span className="text-[10px] font-mono uppercase tracking-widest text-orange">0{i + 1}</span>
              <h3 className="text-lg font-bold tracking-tight mt-4 mb-3">{p.title}</h3>
              <p className="text-sm text-offwhite/70 leading-relaxed">{p.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ============ 4. WhyReactivno ============ */
function WhyReactivno() {
  const items = [
    { title: "Понимаем специфику", desc: "Работаем с B2B-запросами, где важны не клики, а качественные обращения. Знаем, как превратить сложную регламентную терминологию в понятные страницы." },
    { title: "Строем структуру под спрос", desc: "Создаём страницы по каждому типу документа, отрасли и региону, чтобы перехватывать целевой трафик на всех этапах выбора подрядчика." },
    { title: "Считаем в заявках", desc: "Оцениваем не только трафик, но и конверсию в обращения. Прогнозируем количество заявок до старта работ, а не показываем абстрактные «позиции»." },
    { title: "Связка с разработкой", desc: "SEO-отдел работает вместе с веб-разработчиками: ускоряем сайт, внедряем семантику, микроразметку и посадочные страницы без потери скорости." },
  ];
  return (
    <Section id="why" tag="Почему Re:активно" title="Почему работают наши проекты в этой нише">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {items.map((it, i) => (
          <Reveal key={it.title} delay={i * 80}>
            <div className="h-full bg-surface ring-1 ring-white/10 rounded-2xl p-6 md:p-8 hover:ring-orange/40 transition-colors">
              <h3 className="text-lg font-bold tracking-tight mb-3">{it.title}</h3>
              <p className="text-sm text-offwhite/70 leading-relaxed">{it.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ============ 5. Team ============ */
function Team() {
  const seo = [
    { name: "Анастасия", role: "Стратегия · Руководитель SEO-отдела", desc: "Выстраивает стратегию продвижения так, чтобы SEO приносило заявки, а не просто трафик.", photo: anastasiyaPhoto },
    { name: "Антон", role: "SEO · Тим лид", desc: "Работает с техническим и коммерческим SEO, семантикой и ростом видимости по сложным B2B-запросам.", photo: antonPhoto },
  ];
  const dev = [
    { name: "Елена-Лилиана", role: "Проектный менеджер", desc: "Координирует команду и следит за тем, чтобы проект двигался по плану и срокам.", photo: elenaPhoto },
    { name: "Ярослав", role: "Разработка · Lead Веб-разработчик", desc: "Обеспечивает скорость, безопасность и техническую устойчивость сайта к масштабированию.", photo: yaroslavPhoto },
  ];
  return (
    <Section id="team" tag="Команда" title="С вами работает команда, а не «один специалист»">
      <div className="max-w-4xl space-y-14">
        <TeamGroup label="Поисковая оптимизация (SEO)" members={seo} />
        <TeamGroup label="Разработка" members={dev} />
      </div>
    </Section>
  );
}

function TeamGroup({ label, members }: { label: string; members: { name: string; role: string; desc: string; photo: string }[] }) {
  return (
    <div>
      <Reveal>
        <div className="flex items-center gap-4 mb-6">
          <span className="w-4 h-px bg-orange" />
          <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-orange">{label}</h3>
        </div>
      </Reveal>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {members.map((m, i) => (
          <Reveal key={m.name} delay={i * 80}>
            <article className="group bg-surface ring-1 ring-white/10 rounded-2xl overflow-hidden hover:ring-orange/40 transition-colors h-full flex flex-col">
              <div className="relative aspect-[3/4] overflow-hidden bg-navy-deep">
                <img src={m.photo} alt={m.name} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500" />
              </div>
              <div className="p-5 flex flex-col gap-2">
                <h4 className="text-lg font-bold tracking-tight">{m.name}</h4>
                <div className="text-[11px] font-mono uppercase tracking-widest text-orange">{m.role}</div>
                <p className="text-sm text-offwhite/60 leading-relaxed mt-1">{m.desc}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

/* ============ 6. FAQ ============ */
function FAQ() {
  const items = [
    {
      q: "Можно ли продвигать разные виды сертификатов одновременно?",
      a: "Да. Мы строим структуру под каждый тип документа — сертификат соответствия, декларация, отказное письмо, ISO, сертификат системы менеджмента и другие. Каждая услуга получает свою посадочную страницу и семантику.",
    },
    {
      q: "Как быстро появятся первые заявки?",
      a: "Первые результаты от технических доработок и коммерческих страниц появляются через несколько недель. Устойчивый рост заявок формируется по мере развития структуры и ссылочного профиля. Перед стартом мы показываем реалистичный прогноз.",
    },
    {
      q: "Нужен ли новый сайт или можно работать с текущим?",
      a: "Если сайт технически исправен и позволяет масштабировать структуру — продвигаем текущий. Если платформа сильно ограничивает SEO, предложим оптимальный вариант без лишних затрат.",
    },
    {
      q: "Какие запросы дают больше всего заявок?",
      a: "Наиболее конверсионные — коммерческие и региональные запросы: «сертификат соответствия цена», «оформить декларацию ТР ТС», «сертификация в [город]», «ISO 9001 для малого бизнеса» и т.п.",
    },
    {
      q: "Как вы оцениваете результат работы?",
      a: "Отслеживаем рост поисковой видимости, органического трафика, количество и качество обращений, конверсию посадочных страниц и динамику по семантическим кластерам.",
    },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Section id="faq" tag="FAQ" title="Частые вопросы">
      <Reveal>
        <div className="ring-1 ring-white/10">
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <div key={it.q} className="border-b border-white/5 last:border-b-0">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 p-5 md:p-6 text-left hover:bg-surface transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-orange"
                >
                  <div className="flex items-center gap-4 md:gap-6 min-w-0 flex-1">
                    <span className="text-[10px] font-mono text-orange tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-sm md:text-base font-bold uppercase tracking-tight break-words">{it.q}</span>
                  </div>
                  <span className={`text-orange text-2xl leading-none transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>+</span>
                </button>
                <div className="overflow-hidden transition-[grid-template-rows] duration-500 ease-out grid" style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}>
                  <div className="overflow-hidden">
                    <div className="px-5 md:px-6 pb-6 md:pl-[74px] text-sm text-offwhite/70 leading-relaxed">{it.a}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Reveal>
    </Section>
  );
}

/* ============ 7. Final CTA ============ */
function FinalCTA() {
  const perks = [
    "изучим структуру вашего сайта и набор услуг;",
    "покажем, где теряется поисковый спрос;",
    "определим основные точки роста;",
    "оценим потенциал увеличения количества заявок;",
    "подготовим рекомендации по развитию проекта.",
  ];
  return (
    <section id="cta" className="px-4 md:px-6 py-12 md:py-20 bg-navy">
      <div className="max-w-[1600px] mx-auto bg-surface ring-1 ring-orange/30 p-6 sm:p-8 md:p-16 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
        <div className="absolute top-0 right-0 w-64 h-64 bg-orange/10 blur-3xl pointer-events-none" />
        <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <Reveal className="text-left">
            <div className="flex items-center gap-2 mb-6">
              <span className="size-2 bg-orange animate-pulse" />
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-orange">Экспертный разбор · без обязательств</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black uppercase tracking-tighter leading-[0.98] text-balance">
              Узнайте, какой потенциал роста есть у вашего <span className="text-orange">центра</span>
            </h2>
            <div className="mt-8">
              <div className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 mb-4">На экспертном разборе мы</div>
              <ul className="space-y-3">
                {perks.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm text-offwhite/85">
                    <span className="w-5 h-5 grid place-items-center bg-orange/15 ring-1 ring-orange/40 text-orange text-xs shrink-0 mt-0.5">✓</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-sm text-offwhite/60 mt-6">
              После встречи вы получите понятное представление о текущей ситуации и возможностях развития без каких-либо обязательств.
            </p>
          </Reveal>
          <Reveal delay={150} className="w-full">
            <Bitrix24InlineForm />
            <p className="mt-4 text-[11px] text-offwhite/40 leading-relaxed">
              Отправляя заявку, вы соглашаетесь с обработкой персональных данных.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ============ Breadcrumbs ============ */
function Breadcrumbs() {
  const navigate = useNavigate();
  return (
    <div className="pt-[64px] md:pt-[72px] bg-navy border-b border-white/5">
      <div className="max-w-[1600px] mx-auto px-4 md:px-6 py-3 md:py-4 flex flex-wrap items-center gap-3 md:gap-5">
        <nav aria-label="breadcrumb" className="text-[11px] font-mono uppercase tracking-widest text-offwhite/50 flex flex-wrap items-center gap-2">
          <Link to="/" className="hover:text-orange transition-colors">Главная</Link>
          <span className="text-offwhite/30">/</span>
          <Link to="/seo" className="hover:text-orange transition-colors">Поисковая оптимизация (SEO)</Link>
          <span className="text-offwhite/30">/</span>
          <span className="text-offwhite/80">Поисковая оптимизация (SEO) для сертификационных центров</span>
        </nav>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-offwhite/70 hover:text-orange transition-colors border-l border-white/10 pl-3 md:pl-4"
        >
          <span aria-hidden>←</span> Назад
        </button>
      </div>
    </div>
  );
}

/* ============ Page ============ */
export default function SeoCertificationCentersPage() {
  useEffect(() => {
    document.title = "Поисковая оптимизация (SEO) для сертификационных центров — Re:activno";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", "SEO для центров сертификации и лабораторий. Привлекаем заявки на сертификаты соответствия, декларации, ISO и аудит. Рассчитаем потенциал роста.");
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page-wrapper">
      <SiteHeader variant="subpage" />
      <Breadcrumbs />
      <Hero />
      <ForWhom />
      <Problem />
      <WhyReactivno />
      <Team />
      <FAQ />
      <FinalCTA />
      <SiteFooter />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Поисковая оптимизация (SEO) для сертификационных центров",
        description: "SEO для центров сертификации и лабораторий. Привлекаем заявки на сертификаты соответствия, декларации, ISO и аудит.",
        url: "https://re-activno.ru/seo/certification-centers",
        provider: {
          "@type": "Organization",
          name: "Re:activno",
          url: "https://re-activno.ru/",
        },
      }) }} />
    </div>
  );
}
