import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useReveal, useCountUp } from "@/hooks/use-reveal";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import BitrixForm from "@/components/BitrixForm";
import TeamCompact from "@/components/sections/TeamCompact";
import { CERTIFICATION_CASES } from "@/lib/certificationCases";
import { BLOG_ARTICLES } from "@/lib/blogArticles";

const anastasiyaPhoto = "/images/team/anastasiya.webp";
const antonPhoto = "/images/team/anton.jpg";
const elenaPhoto = "/images/team/elena.png";
const yaroslavPhoto = "/images/team/yaroslav.webp";

// Popup form triggered by CTA button clicks
const B24_CLICK_FORM = "click/240/uwbjjg";
const B24_CLICK_LOADER = "https://cdn-ru.bitrix24.ru/b2952919/crm/form/loader_240.js";
// Inline form embedded inside the "Экспертный разбор" block
const B24_INLINE_FORM = "inline/250/ea3l04";
const B24_INLINE_LOADER = "https://cdn-ru.bitrix24.ru/b2952919/crm/form/loader_250.js";
// Popup form for the "Что дальше" expert-review CTA
const B24_EXPERT_FORM = "click/250/ea3l04";
const B24_EXPERT_LOADER = "https://cdn-ru.bitrix24.ru/b2952919/crm/form/loader_250.js";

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

/* ============ HERO ============ */
function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-8 md:pt-16 lg:pt-24 pb-12 md:pb-20 px-4 md:px-6 bg-navy">
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
      <div className="absolute -top-40 -right-40 w-[520px] h-[520px] bg-orange/10 blur-[120px] pointer-events-none" />
      <div className="max-w-[1600px] mx-auto relative">
        <Reveal>
          <div className="flex items-center gap-2 md:gap-3 mb-5 md:mb-8 flex-wrap">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-offwhite/40">— СЕРТИФИКАЦИЯ</span>
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-orange">· SEO</span>
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-offwhite/40">· ДОКУМЕНТЫ</span>
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-offwhite/40">· АНАЛИТИКА</span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <Reveal delay={80}>
              <h1 className="text-[1.9rem] sm:text-[2.25rem] md:text-5xl lg:text-[3.4rem] font-bold uppercase leading-[1.06] tracking-tight text-balance">
                Поисковая оптимизация (SEO) для <span className="text-orange">роста заявок</span> в сертификационные центры
              </h1>
            </Reveal>
            <Reveal delay={180}>
              <p className="mt-5 md:mt-8 text-sm md:text-base lg:text-lg text-offwhite/60 leading-relaxed">
                До начала проекта рассчитываем потенциал роста, анализируем приоритетные документы,
                категории продукции и сценарии обращения, оцениваем поисковый спрос и показываем,
                какие целевые запросы может охватить органический поиск. Формируем план развития
                с измеримыми KPI и прозрачной дорожной картой.
              </p>
            </Reveal>
            <Reveal delay={280}>
              <div className="mt-8 md:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <a
                  href="#calc-section"
                  onClick={(e) => {
                    e.preventDefault();
                    const el = document.getElementById("calc-section");
                    const header = document.querySelector(".site-header");
                    if (!el) return;
                    const offset = header ? header.getBoundingClientRect().height + 16 : 80;
                    const top = el.getBoundingClientRect().top + window.scrollY - offset;
                    window.scrollTo({ top, behavior: "smooth" });
                  }}
                  className="group inline-flex items-center justify-center gap-3 bg-orange text-white text-sm sm:text-base font-bold px-5 sm:px-8 py-3 sm:py-4 rounded-xl w-full sm:w-auto hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(255,107,26,0.35)] shadow-[0_4px_20px_rgba(255,107,26,0.3)] transition-all"
                >
                  Рассчитать потенциал проекта
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </a>
                <span className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 text-center sm:text-left">
                  Без обязательств · 3 минуты
                </span>
              </div>
            </Reveal>
            <RouteSchematic />
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={200}>
              <HeroDashboard />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function RouteSchematic() {
  const nodes = ["Документ", "Категория продукции", "Сценарий клиента", "Заявка"];
  return (
    <div className="mt-10 md:mt-14 bg-surface/60 ring-1 ring-white/10 rounded-xl p-4 md:p-5">
      <div className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 mb-4">
        Схема · Документ → категория продукции → сценарий клиента → заявка
      </div>
      <div className="flex items-center gap-2 md:gap-3 overflow-x-auto pb-1">
        {nodes.map((n, i) => (
          <div key={n} className="flex items-center gap-2 md:gap-3 shrink-0">
            <span className="px-3 py-2 bg-navy ring-1 ring-white/10 text-[11px] md:text-xs whitespace-nowrap">{n}</span>
            {i < nodes.length - 1 && <span className="text-orange/60 text-xs">→</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

function HeroDashboard() {
  const rows = [
    { l: "Потенциал поискового спроса", unit: "оценивается на старте", spark: [2, 4, 6, 8, 10, 13, 16, 18], color: "#FF6B1A" },
    { l: "Приоритетные документы и услуги", unit: "фиксируем по вашему бизнесу", spark: [3, 4, 5, 6, 7, 8, 9, 10], color: "rgba(245,247,250,0.4)" },
    { l: "Категории продукции", unit: "в пределах фактических услуг", spark: [1, 2, 3, 4, 5, 6, 7, 8], color: "rgba(245,247,250,0.4)" },
    { l: "Неохваченные поисковые сценарии", unit: "не охвачены сайтом", spark: [10, 9, 8, 7, 6, 5, 4, 3], color: "#FF6B1A" },
    { l: "Потенциал роста квалифицированных заявок", unit: "оценка по кластерам спроса", spark: [1, 2, 3, 4, 5, 6, 8, 10], color: "#FF6B1A" },
    { l: "KPI проекта", unit: "измеримые показатели", spark: [1, 2, 3, 5, 7, 10, 14, 18], color: "#FF6B1A", accent: true },
  ];

  return (
    <div className="bg-surface ring-1 ring-white/10 rounded-md p-4 md:p-5 shadow-2xl shadow-black/40">
      <div className="flex items-center justify-between mb-4 md:mb-5">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 bg-orange rounded-full animate-pulse" />
          <span className="text-[10px] font-mono uppercase tracking-widest text-offwhite/50">
            Проект · Сертификационный центр
          </span>
        </div>
        <span className="text-[10px] font-mono uppercase tracking-widest text-offwhite/30">DASHBOARD</span>
      </div>
      <div className="divide-y divide-white/5">
        {rows.map((r, i) => (
          <HeroRow key={r.l} {...r} delay={i * 120} />
        ))}
      </div>
      <div className="mt-4 md:mt-5 pt-4 md:pt-5 border-t border-white/5 flex items-center justify-between gap-3 text-[10px] font-mono uppercase tracking-widest">
        <span className="text-offwhite/40">Показатели рассчитываются под ваш проект</span>
        <span className="text-orange whitespace-nowrap">→ расчёт</span>
      </div>
    </div>
  );
}

function HeroRow({ l, unit, spark, color, accent, delay }: { l: string; unit: string; spark: number[]; color: string; accent?: boolean; delay: number }) {
  const { ref, shown } = useReveal();
  const max = Math.max(...spark);
  const min = Math.min(...spark);
  const w = 100, h = 24;
  const pts = spark
    .map((sv, i) => `${(i / (spark.length - 1)) * w},${h - ((sv - min) / (max - min || 1)) * (h - 2) - 1}`)
    .join(" ");
  return (
    <div ref={ref} className="py-3 grid grid-cols-12 items-center gap-3">
      <div className="col-span-7 sm:col-span-7">
        <div className={`text-[11px] uppercase tracking-wide ${accent ? "text-orange" : "text-offwhite/70"}`}>{l}</div>
        <div className="text-[9px] font-mono uppercase tracking-widest text-offwhite/30 mt-0.5">{unit}</div>
      </div>
      <div className="col-span-5">
        <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="w-full h-6" aria-hidden="true">
          <polyline
            fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
            points={pts}
            style={{
              strokeDasharray: 200,
              strokeDashoffset: shown ? 0 : 200,
              transition: `stroke-dashoffset 1200ms ${delay}ms cubic-bezier(0.16,1,0.3,1)`,
            }}
          />
        </svg>
      </div>
    </div>
  );
}

/* ============ 2. For whom ============ */
function ForWhom() {
  const items = [
    { code: "01", title: "Аккредитованные органы по сертификации", desc: "Развивают направления в пределах своей области аккредитации и привлекают заявки по конкретным видам продукции и документам." },
    { code: "02", title: "Центры сопровождения сертификации", desc: "Помогают определить задачу, подготовить комплект материалов и организовать взаимодействие с органами и лабораториями." },
    { code: "03", title: "Испытательные лаборатории", desc: "Получают обращения на испытания продукции и подготовку протоколов в пределах подтвержденной компетенции." },
    { code: "04", title: "Органы по сертификации систем менеджмента", desc: "Привлекают компании на сертификацию систем менеджмента на соответствие конкретным стандартам." },
    { code: "05", title: "Центры специализированной документации", desc: "Сопровождают оформление СГР, отказных писем, добровольных документов и других фактически представленных направлений." },
    { code: "06", title: "Компании по технической документации", desc: "Работают с техническими условиями, руководствами, маркировкой и доказательственными материалами для оценки соответствия." },
  ];
  return (
    <Section
      id="Сегменты"
      tag="Для кого"
      title="Этот продукт разработан специально для компаний, которые помогают бизнесу подтверждать соответствие продукции и оформлять необходимые документы"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 ring-1 ring-white/5">
        {items.map((it, i) => (
          <Reveal key={it.code} delay={(i % 3) * 80}>
            <div className="bg-navy p-6 md:p-8 h-full group hover:bg-surface transition-all duration-300">
              <div className="flex items-baseline justify-between mb-6">
                <span className="text-[10px] font-mono uppercase tracking-widest text-white/30">{it.code}</span>
                <div className="h-px flex-1 ml-4 bg-white/5 group-hover:bg-orange/40 transition-colors" />
              </div>
              <h3 className="text-sm md:text-base font-bold uppercase tracking-tight mb-3">{it.title}</h3>
              <p className="text-sm text-offwhite/70 leading-relaxed">{it.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal delay={200}>
        <div className="mt-10">
          <Bitrix24Button className="btn-orange inline-flex">Найти свой сегмент →</Bitrix24Button>
        </div>
      </Reveal>
    </Section>
  );
}

/* ============ 3. Losing demand ============ */
function LosingDemand() {
  return (
    <Section
      id="Проблема"
      tag="Почему это происходит"
      title="Большинство сертификационных центров продолжают терять поисковый спрос"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Reveal className="lg:col-span-6">
          <div className="bg-surface ring-1 ring-white/10 p-6 md:p-8 h-full">
            <p className="text-base md:text-lg text-offwhite/75 leading-relaxed">
              Компании развивают отделы продаж, работают с рекомендациями и партнерами, размещаются
              в каталогах и инвестируют в контекстную рекламу. Но потенциальные заказчики не находят
              их по конкретным сочетаниям документа, категории продукции и бизнес-задачи.
            </p>
            <p className="mt-5 text-base md:text-lg text-offwhite/75 leading-relaxed">
              Основная причина — сайт не работает как система привлечения и квалификации заявок.
              Одна общая страница «Сертификация продукции» не охватывает спрос по сертификатам,
              декларациям, испытаниям, стандартам, категориям товаров, роли заявителя и сценарию
              вывода продукции на рынок.
            </p>
            <ul className="mt-8 space-y-3">
              {["Расходы на платный трафик", "Рост стоимости контакта", "Нагрузка на отдел продаж"].map((t) => (
                <li key={t} className="flex items-center gap-3 text-sm text-offwhite/80">
                  <span className="w-2 h-2 bg-destructive rounded-full shrink-0" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal className="lg:col-span-6" delay={120}>
          <div className="bg-surface ring-1 ring-white/10 p-6 md:p-8 h-full">
            <div className="flex items-center justify-between mb-6">
              <span className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40">Неохваченные кластеры спроса</span>
              <span className="text-[10px] font-mono uppercase tracking-widest text-orange">СХЕМА</span>
            </div>
            <DivergenceChart />
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="flex items-center gap-2 text-offwhite/70">
                <span className="w-3 h-0.5 bg-destructive shrink-0" /> Расходы на платный трафик
              </div>
              <div className="flex items-center gap-2 text-offwhite/70">
                <span className="w-3 h-0.5 bg-offwhite/40 shrink-0" /> Квалифицированные заявки из поиска
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

function DivergenceChart() {
  const w = 100, h = 42;
  const ads = [4, 6, 9, 12, 16, 20, 25, 30, 34, 37, 40, 42];
  const leads = [16, 16, 15, 15, 14, 14, 14, 13, 13, 13, 12, 12];
  const line = (arr: number[], max: number) =>
    arr.map((v, i) => `${(i / (arr.length - 1)) * w},${h - (v / max) * (h - 2) - 1}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="w-full h-40" aria-hidden="true">
      {[0.25, 0.5, 0.75].map((f) => (
        <line key={f} x1={0} x2={w} y1={h * f} y2={h * f} stroke="rgba(255,255,255,0.05)" strokeWidth={0.3} />
      ))}
      <polyline fill="none" stroke="rgba(245,247,250,0.5)" strokeWidth="0.8" points={line(leads, 42)} strokeLinecap="round" />
      <polyline fill="none" stroke="#EF4444" strokeWidth="1.1" points={line(ads, 42)} strokeLinecap="round" />
    </svg>
  );
}

/* ============ 4. Recognize ============ */
function Recognize() {
  const items = [
    "Сайт перечисляет услуги, но квалифицированных заявок из органического поиска почти нет.",
    "Под сертификаты, декларации, испытания и разные категории продукции используется одна общая страница.",
    "Большая часть новых клиентов приходит через рекламу, рекомендации, партнеров или холодные продажи.",
    "Менеджеры получают вопросы «сколько стоит сертификат» без описания продукции, заявителя и задачи.",
    "Компания добавляет новые направления, но поисковая видимость и органический трафик почти не растут.",
    "В аналитике одинаково считаются реальный проект, консультационный вопрос и нецелевое обращение.",
  ];
  return (
    <Section id="Узнали" tag="Узнали себя?" title="Если вы узнали хотя бы 2–3 пункта — потенциал роста вашей компании уже есть">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((t, i) => (
            <Reveal key={t} delay={(i % 2) * 80}>
              <div className="bg-surface ring-1 ring-white/10 p-6 h-full flex gap-4">
                <span className="w-3 h-3 mt-1 bg-destructive rounded-full shrink-0 shadow-[0_0_12px_rgba(239,68,68,0.6)]" />
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-destructive mb-2">
                    Симптом · {String(i + 1).padStart(2, "0")}
                  </div>
                  <p className="text-sm text-offwhite/85 leading-relaxed">{t}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="lg:col-span-4" delay={120}>
          <div className="bg-surface ring-1 ring-orange/30 p-6 md:p-8 h-full flex flex-col justify-between">
            <div className="text-[10px] font-mono uppercase tracking-widest text-orange mb-4">// Инсайт</div>
            <p className="text-base md:text-lg text-offwhite/85 leading-relaxed">
              Большинство сертификационных центров теряют спрос не потому, что бизнесу не нужны
              документы, а потому, что сайт не отвечает на конкретную задачу и не собирает данные
              для первичной квалификации.
            </p>
            <div className="mt-8 text-[10px] font-mono uppercase tracking-widest text-offwhite/40">
              Несколько проблем одновременно — типичная картина ниши
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/* ============ 5. Why it happens ============ */
function WhyItHappens() {
  const usual = ["Услуги", "Сертификация продукции", "Перечень документов", "Общая форма «Оставить заявку»"];
  const client = ["Задача и продукция", "Применимые сценарии", "Страница под конкретный запрос", "Квалифицирующая форма", "Экспертный разбор"];
  const facts = [
    "какая продукция требует оформления;",
    "кто производитель и заявитель;",
    "страну производства и формат поставки;",
    "предполагаемый документ или применимый стандарт;",
    "какие технические материалы уже подготовлены;",
    "желаемый срок запуска.",
  ];
  return (
    <Section
      id="Почему"
      tag="Почему так происходит"
      title="Клиент ищет не сертификационный центр. Он ищет способ оформить документы на конкретную продукцию и не остановить продажи"
    >
      <Reveal>
        <div className="w-full">
          <p className="text-base md:text-lg text-offwhite/75 leading-relaxed">
            Решение начинается с практической задачи: выпустить продукцию в обращение, импортировать
            партию, начать продажи на маркетплейсе, выполнить требования торговой сети, участвовать
            в закупке или подтвердить требования контрагента. Клиент может знать:
          </p>
          <ul className="mt-5 space-y-2.5">
            {facts.map((f) => (
              <li key={f} className="flex gap-3 text-sm md:text-base text-offwhite/75 leading-relaxed">
                <span className="text-orange shrink-0">→</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-base md:text-lg text-offwhite/75 leading-relaxed">
            При этом клиент не обязан заранее правильно определить процедуру. Если сайт не помогает
            найти страницу под его задачу, понять этапы и передать исходные данные эксперту,
            пользователь уходит к конкуренту.
          </p>
        </div>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-6 items-stretch">
        <Reveal>
          <div className="bg-surface ring-1 ring-white/10 p-6 md:p-8 h-full">
            <div className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 mb-6">Как устроен обычный сайт</div>
            <div className="space-y-3">
              {usual.map((t, i) => (
                <div key={t}>
                  <div className="bg-navy ring-1 ring-white/10 px-4 py-3 text-sm">{t}</div>
                  {i < usual.length - 1 && <div className="text-center text-offwhite/30 my-1">↓</div>}
                </div>
              ))}
            </div>
            <div className="mt-6 text-xs text-offwhite/50 italic">
              Пользователь самостоятельно пытается определить, какой раздел и документ ему подходят.
            </div>
          </div>
        </Reveal>

        <Reveal delay={120} className="flex md:items-center justify-center">
          <div className="bg-orange/10 ring-1 ring-orange/40 px-4 py-4 md:py-6 text-orange text-[10px] font-mono uppercase tracking-widest text-center w-full md:w-max">
            Структура сайта ≠ Поисковое<br className="hidden md:block" /> поведение клиента
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div className="bg-surface ring-1 ring-orange/30 p-6 md:p-8 h-full">
            <div className="text-[10px] font-mono uppercase tracking-widest text-orange mb-6">Сайт по логике клиента</div>
            <div className="space-y-3">
              {client.map((t, i) => (
                <div key={t}>
                  <div className="bg-navy ring-1 ring-orange/30 px-4 py-3 text-sm">{t}</div>
                  {i < client.length - 1 && <div className="text-center text-orange/60 my-1">↓</div>}
                </div>
              ))}
            </div>
            <div className="mt-6 text-xs text-offwhite/50 italic">
              Сайт не выдает юридический вывод автоматически, а помогает корректно сформулировать
              задачу и передать ее специалисту.
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/* ============ 6. How we solve ============ */
function HowWeSolve() {
  const nodes = [
    { t: "Анализ отрасли и бизнеса", d: "Изучаем услуги, роли участников, компетенции, категории продукции, экономику, конкурентов и поисковый спрос." },
    { t: "Проектирование структуры", d: "Формируем архитектуру по документам, продукции, требованиям и бизнес-сценариям клиента." },
    { t: "Развитие посадочных страниц", d: "Создаем понятные точки входа с процессом, доказательствами и квалифицирующими формами." },
    { t: "Масштабирование поискового спроса", d: "Охватываем новые подтвержденные направления и категории без массового создания дублей." },
    { t: "Рост количества квалифицированных заявок", d: "Измеряем не только позиции и трафик, но и качество обращений, CRM-статусы и сделки." },
  ];
  return (
    <Section
      id="Решение"
      tag="Как мы решаем эту задачу"
      title="Мы превращаем сайт сертификационного центра в систему получения квалифицированных заявок"
    >
      <Reveal>
        <p className="text-base md:text-lg text-offwhite/75 leading-relaxed mb-10">
          Мы начинаем не с продвижения одной общей страницы. Сначала определяем фактические роли
          компании и партнеров, приоритетные документы, категории продукции, экономику проекта
          и критерии квалифицированного обращения. После этого строим систему страниц и контента,
          которую можно масштабировать по подтвержденным направлениям без дублирования
          и рискованных обещаний.
        </p>
      </Reveal>
      <div className="relative bg-surface ring-1 ring-white/10 p-6 md:p-10 rounded-sm">
        <div className="relative grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-4">
          <div className="hidden md:block absolute left-[8%] right-[8%] top-9 h-px bg-gradient-to-r from-orange/10 via-orange to-orange/10" />
          {nodes.map((n, i) => (
            <Reveal key={n.t} delay={i * 100}>
              <div className="relative">
                <div className="w-10 h-10 grid place-items-center bg-navy ring-1 ring-orange text-orange text-xs font-mono relative z-10 mb-4">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="text-sm font-bold uppercase tracking-tight mb-2">{n.t}</div>
                <div className="text-sm text-offwhite/75 leading-relaxed">{n.d}</div>
                {i < nodes.length - 1 && (
                  <div className="md:hidden text-orange/60 mt-4" aria-hidden>↓</div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <Reveal delay={200}>
        <p className="mt-8 text-base md:text-lg font-bold text-orange leading-snug">
          Мы строим систему, которая развивается вместе с экспертизой центра и становится
          долгосрочным источником квалифицированных заявок.
        </p>
      </Reveal>
    </Section>
  );
}

/* ============ 7. Pre-project forecast ============ */
function PreProjectForecast() {
  const cards = [
    { t: "Потенциал поискового спроса", d: "Определяем объем коммерческих запросов, который пока не охвачен сайтом." },
    { t: "Потенциал роста квалифицированных заявок", d: "Оцениваем, как расширение поискового охвата может повлиять на количество релевантных обращений." },
    { t: "Приоритетные направления развития", d: "Показываем документы, категории продукции и сценарии с наибольшим подтвержденным потенциалом." },
    { t: "План работ и KPI", d: "Формируем дорожную карту с понятными этапами и измеримыми показателями без гарантии фиксированных цифр." },
  ];
  return (
    <Section
      id="Прогноз"
      tag="Перед началом проекта"
      title="Перед стартом проекта мы рассчитываем потенциал роста именно для вашей компании"
    >
      <Reveal>
        <p className="text-base md:text-lg text-offwhite/75 leading-relaxed mb-10">
          Мы изучаем текущий сайт, перечень услуг, фактические компетенции, категории продукции,
          конкурентов, поисковый спрос, рекламные данные и аналитику, чтобы определить реальные
          точки роста. До начала работ вы получаете предварительную модель и понимаете, за счет
          каких страниц и кластеров спроса можно увеличить количество квалифицированных заявок.
        </p>
      </Reveal>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          {cards.map((c, i) => (
            <Reveal key={c.t} delay={i * 80}>
              <div className="bg-surface ring-1 ring-white/10 p-6 md:p-8 h-full hover:ring-orange/40 transition-colors">
                <div className="text-[10px] font-mono uppercase tracking-widest text-orange mb-3">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="text-base md:text-lg font-bold uppercase tracking-tight mb-3">{c.t}</h3>
                <p className="text-sm text-offwhite/70 leading-relaxed">{c.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="lg:col-span-4" delay={120}>
          <div className="bg-surface ring-1 ring-white/10 p-6 md:p-8 h-full flex flex-col">
            <div className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 mb-4">Аналитическая панель</div>
            <MiniForecast />
            <div className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between gap-3 border-b border-white/5 pb-2">
                <span className="text-offwhite/50">Потенциал поискового спроса</span>
                <span className="text-orange font-mono">по кластерам</span>
              </div>
              <div className="flex justify-between gap-3 border-b border-white/5 pb-2">
                <span className="text-offwhite/50">Приоритетные документы и услуги</span>
                <span className="font-mono text-offwhite/80">по вашему бизнесу</span>
              </div>
              <div className="flex justify-between gap-3 border-b border-white/5 pb-2">
                <span className="text-offwhite/50">Категории продукции</span>
                <span className="font-mono text-offwhite/80">уточняем на старте</span>
              </div>
              <div className="flex justify-between gap-3 border-b border-white/5 pb-2">
                <span className="text-offwhite/50">Неохваченные поисковые сценарии</span>
                <span className="font-mono text-offwhite/80">по вашему сайту</span>
              </div>
              <div className="flex justify-between gap-3 border-b border-white/5 pb-2">
                <span className="text-offwhite/50">Потенциал роста квалифицированных заявок</span>
                <span className="text-orange font-mono">оценка</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-offwhite/50">KPI проекта</span>
                <span className="font-mono text-offwhite/80">фиксируем на старте</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

function MiniForecast() {
  const w = 100, h = 40;
  const data = [5, 7, 10, 14, 19, 25, 32, 39, 45, 50, 54, 57];
  const max = Math.max(...data);
  const points = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - (v / max) * (h - 4) - 2}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="w-full h-24" aria-hidden="true">
      <defs>
        <linearGradient id="certMfg" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#FF6B1A" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#FF6B1A" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon fill="url(#certMfg)" points={`0,${h} ${points} ${w},${h}`} />
      <polyline fill="none" stroke="#FF6B1A" strokeWidth="0.8" points={points} />
    </svg>
  );
}

/* ============ 8. Calculator (качественная предварительная оценка) ============ */
const CERT_REGIONS: { id: string; title: string }[] = [
  { id: "225", title: "Вся Россия" },
  { id: "1", title: "Москва и Московская область" },
  { id: "10174", title: "Санкт-Петербург и Ленинградская область" },
  { id: "3", title: "Центральная Россия" },
  { id: "17", title: "Северо-Запад" },
  { id: "40", title: "Поволжье" },
  { id: "52", title: "Урал" },
  { id: "59", title: "Сибирь" },
  { id: "26", title: "Юг России" },
  { id: "102444", title: "Северный Кавказ" },
  { id: "73", title: "Дальний Восток" },
];

const CERT_SEGMENTS: { slug: string; label: string }[] = [
  { slug: "cert_product_certification", label: "Сертификация и декларирование продукции" },
  { slug: "cert_sgr", label: "Государственная регистрация продукции (СГР)" },
  { slug: "cert_iso", label: "Сертификация ISO" },
  { slug: "cert_lab_tests", label: "Лабораторные испытания и экспертиза продукции" },
  { slug: "cert_sout", label: "СОУТ и охрана труда" },
  { slug: "cert_industrial_safety", label: "Промышленная безопасность и технический контроль" },
];

type WordstatSuccess = {
  success: true;
  source?: string;
  updatedAt?: string;
  metrics: {
    commercialDemand: number;
    commercialTraffic: number;
    infoTraffic: number;
    potentialTraffic: number;
    additionalTraffic: number;
    currentLeads: number;
    additionalLeads: number;
    forecastLeads: number;
  };
  config?: { ctr?: number; infoShare?: number; conversionRate?: number };
  meta?: { cacheHit?: boolean; cachedAt?: string };
};

type WordstatError = { success: false; error?: { code?: string; message?: string } };

const ERROR_MESSAGES: Record<string, string> = {
  invalid_city: "Выберите хотя бы один регион продвижения.",
  invalid_regions: "Выберите хотя бы один регион продвижения.",
  invalid_object_type: "Выберите хотя бы одно направление услуг.",
  invalid_traffic: "Укажите корректное значение текущего трафика.",
  unauthorized: "Ошибка авторизации сервиса. Мы уже разбираемся.",
  wordstat_rate_limit: "Wordstat временно ограничивает запросы. Попробуйте через минуту.",
  wordstat_unavailable: "Wordstat недоступен. Попробуйте позже.",
  internal_error: "Внутренняя ошибка сервиса. Попробуйте ещё раз.",
  network_error: "Не удалось связаться с сервером. Проверьте соединение.",
  invalid_response: "Сервис вернул неполный результат. Попробуйте ещё раз.",
};

const WORDSTAT_API_URL =
  (import.meta.env.VITE_WORDSTAT_API_URL as string | undefined) ??
  "https://jvszjhyjmlurwblnwwzl.supabase.co/functions/v1/wordstat-forecast";

const WORDSTAT_API_KEY =
  (import.meta.env.VITE_WORDSTAT_API_KEY as string | undefined) ??
  "sb_publishable__cTOq3yXH---9tEpi0c-wQ_tNeSVN-Q";

const isValidWordstatSuccess = (value: WordstatSuccess | WordstatError | null): value is WordstatSuccess =>
  value?.success === true &&
  value.metrics != null &&
  Object.values(value.metrics).every((metric) => typeof metric === "number" && Number.isFinite(metric));

function Calculator() {
  const [regions, setRegions] = useState<string[]>([]);
  const [regOpen, setRegOpen] = useState(false);
  const regRef = useRef<HTMLDivElement | null>(null);
  const [segments, setSegments] = useState<string[]>([]);
  const [segOpen, setSegOpen] = useState(false);
  const segRef = useRef<HTMLDivElement | null>(null);
  const [site, setSite] = useState("");
  const [currentTraffic, setCurrentTraffic] = useState(1200);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [data, setData] = useState<WordstatSuccess | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const lastClickRef = useRef(0);

  useEffect(() => {
    if (!regOpen && !segOpen) return;
    const onDown = (e: MouseEvent) => {
      if (regRef.current && !regRef.current.contains(e.target as Node)) setRegOpen(false);
      if (segRef.current && !segRef.current.contains(e.target as Node)) setSegOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setRegOpen(false); setSegOpen(false); }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [regOpen, segOpen]);

  async function handleCalculate() {
    const now = Date.now();
    if (now - lastClickRef.current < 400) return;
    lastClickRef.current = now;
    setData(null);
    if (regions.length === 0) {
      setErrorMsg(ERROR_MESSAGES.invalid_regions);
      setStatus("error");
      return;
    }
    if (segments.length === 0) {
      setErrorMsg(ERROR_MESSAGES.invalid_object_type);
      setStatus("error");
      return;
    }
    if (!site.trim()) {
      setErrorMsg("Укажите адрес вашего сайта");
      setStatus("error");
      return;
    }
    setStatus("loading");
    setErrorMsg(null);
    const selectedRegions = CERT_REGIONS.filter((r) => regions.includes(r.id));
    const segmentTitles: Record<string, string> = {};
    for (const s of segments) {
      const found = CERT_SEGMENTS.find((x) => x.slug === s);
      if (found) segmentTitles[s] = found.label;
    }
    const body: Record<string, unknown> = {
      regions: selectedRegions.map((r) => ({ id: r.id, title: r.title })),
      calculator: "Центры сертификации",
      segments,
      segmentTitles,
      currentTraffic,
      site: site.trim(),
    };
    try {
      const res = await fetch(WORDSTAT_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${WORDSTAT_API_KEY}`,
        },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(180000),
      });
      let json: WordstatSuccess | WordstatError | null = null;
      try { json = (await res.json()) as WordstatSuccess | WordstatError; } catch { json = null; }
      if (!res.ok || !json || json.success !== true) {
        const code = json?.success === false ? json.error?.code : undefined;
        const fallbackCode = code ?? (res.status === 401 ? "unauthorized" : res.status === 429 ? "wordstat_rate_limit" : res.status >= 500 ? "wordstat_unavailable" : "internal_error");
        setErrorMsg(ERROR_MESSAGES[fallbackCode] ?? (json?.success === false ? json.error?.message : undefined) ?? "Ошибка расчёта.");
        setStatus("error");
        return;
      }
      if (!isValidWordstatSuccess(json)) {
        setErrorMsg(ERROR_MESSAGES.invalid_response);
        setStatus("error");
        return;
      }
      setData(json);
      setStatus("success");
    } catch {
      setErrorMsg(ERROR_MESSAGES.network_error);
      setStatus("error");
    }
  }

  const metrics = data?.metrics;
  const cfg = data?.config;

  const forecast = useMemo(() => {
    const target = metrics?.potentialTraffic ?? 0;
    const start = currentTraffic;
    return Array.from({ length: 12 }, (_, i) => {
      const p = i / 11;
      const eased = 1 - Math.pow(1 - p, 2.2);
      return Math.round(start + (target - start) * eased);
    });
  }, [metrics?.potentialTraffic, currentTraffic]);

  const configLine = cfg
    ? `CTR ${Math.round((cfg.ctr ?? 0) * 100)}% · инфо-трафик +${Math.round((cfg.infoShare ?? 0) * 100)}% · конверсия ${((cfg.conversionRate ?? 0) * 100).toFixed(1)}%`
    : "Расчёт по данным Яндекс Wordstat";

  const isPlaceholder = status !== "success";
  const disabled = status === "loading" || regions.length === 0 || segments.length === 0 || !site.trim();

  const allRegionsSelected = regions.length === CERT_REGIONS.length;
  const regionTrigger =
    regions.length === 0
      ? "Выберите регионы"
      : allRegionsSelected
        ? "Все регионы"
        : regions.length === 1
          ? (CERT_REGIONS.find((r) => r.id === regions[0])?.title ?? "1 регион")
          : `${CERT_REGIONS.find((r) => r.id === regions[0])?.title ?? ""} +${regions.length - 1}`;

  const allSegSelected = segments.length === CERT_SEGMENTS.length;
  const segTrigger =
    segments.length === 0
      ? "Выберите направления"
      : allSegSelected
        ? "Все направления"
        : segments.length === 1
          ? (CERT_SEGMENTS.find((x) => x.slug === segments[0])?.label ?? "1 направление")
          : `${CERT_SEGMENTS.find((x) => x.slug === segments[0])?.label ?? ""} +${segments.length - 1}`;

  return (
    <Section id="calc-section" tag="Калькулятор потенциала" title="Рассчитайте потенциал роста для вашего сертификационного центра">
      <Reveal>
        <p className="text-sm md:text-base text-offwhite/60 mb-10 leading-relaxed">
          Ответьте на несколько вопросов, и мы подготовим предварительную оценку потенциала
          вашего проекта. Расчёт строится на реальных данных Яндекс Wordstat.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <Reveal className="lg:col-span-4">
          <div className="bg-surface ring-1 ring-white/10 p-6 md:p-8 space-y-6 h-full">
            <div className="relative" ref={regRef}>
              <label className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 block mb-3">Регионы продвижения</label>
              <button
                type="button"
                onClick={() => { setRegOpen((v) => !v); setSegOpen(false); }}
                aria-haspopup="listbox"
                aria-expanded={regOpen}
                className={`w-full flex items-center justify-between gap-3 bg-navy ring-1 ring-white/10 px-4 py-3 text-sm text-left focus:ring-orange outline-none transition-colors ${regOpen ? "ring-orange" : ""}`}
              >
                <span className={`truncate ${regions.length === 0 ? "text-offwhite/40" : "text-offwhite"}`}>{regionTrigger}</span>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className={`shrink-0 transition-transform ${regOpen ? "rotate-180" : ""}`} aria-hidden="true">
                  <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              {regOpen && (
                <div role="listbox" aria-multiselectable="true" className="absolute z-20 mt-2 w-full max-h-72 overflow-auto bg-navy ring-1 ring-white/10 shadow-xl">
                  <button
                    type="button"
                    role="option"
                    aria-selected={allRegionsSelected}
                    onClick={() => setRegions(allRegionsSelected ? [] : CERT_REGIONS.map((r) => r.id))}
                    className={`w-full flex items-center gap-3 py-2.5 px-3 text-xs text-left border-b border-white/10 transition-colors hover:bg-white/5 ${allRegionsSelected ? "text-orange" : "text-offwhite"}`}
                  >
                    <span className={`inline-flex items-center justify-center w-[14px] h-[14px] ring-1 ${allRegionsSelected ? "bg-orange ring-orange text-navy" : "ring-white/30 text-transparent"}`}>
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                        <path d="M2 5.2L4 7.2L8 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span className="font-medium uppercase tracking-wider">Все</span>
                  </button>
                  {CERT_REGIONS.map((r) => {
                    const active = regions.includes(r.id);
                    return (
                      <button
                        key={r.id}
                        type="button"
                        role="option"
                        aria-selected={active}
                        onClick={() => setRegions((prev) => (prev.includes(r.id) ? prev.filter((x) => x !== r.id) : [...prev, r.id]))}
                        className={`w-full flex items-center gap-3 py-2.5 px-3 text-xs text-left leading-tight transition-colors hover:bg-white/5 ${active ? "text-offwhite" : "text-offwhite/70"}`}
                      >
                        <span className={`inline-flex items-center justify-center w-[14px] h-[14px] shrink-0 ring-1 ${active ? "bg-orange ring-orange text-navy" : "ring-white/30 text-transparent"}`}>
                          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                            <path d="M2 5.2L4 7.2L8 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                        <span>{r.title}</span>
                      </button>
                    );
                  })}
                </div>
              )}
              <p className="mt-2 text-[11px] text-offwhite/40">Можно выбрать несколько регионов — показы суммируются.</p>
            </div>

            <div className="relative" ref={segRef}>
              <label className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 block mb-3">Направления услуг</label>
              <button
                type="button"
                onClick={() => { setSegOpen((v) => !v); setRegOpen(false); }}
                aria-haspopup="listbox"
                aria-expanded={segOpen}
                className={`w-full flex items-center justify-between gap-3 bg-navy ring-1 ring-white/10 px-4 py-3 text-sm text-left focus:ring-orange outline-none transition-colors ${segOpen ? "ring-orange" : ""}`}
              >
                <span className={`truncate ${segments.length === 0 ? "text-offwhite/40" : "text-offwhite"}`}>{segTrigger}</span>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className={`shrink-0 transition-transform ${segOpen ? "rotate-180" : ""}`} aria-hidden="true">
                  <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              {segOpen && (
                <div role="listbox" aria-multiselectable="true" className="absolute z-20 mt-2 w-full max-h-72 overflow-auto bg-navy ring-1 ring-white/10 shadow-xl">
                  <button
                    type="button"
                    role="option"
                    aria-selected={allSegSelected}
                    onClick={() => setSegments(allSegSelected ? [] : CERT_SEGMENTS.map((s) => s.slug))}
                    className={`w-full flex items-center gap-3 py-2.5 px-3 text-xs text-left border-b border-white/10 transition-colors hover:bg-white/5 ${allSegSelected ? "text-orange" : "text-offwhite"}`}
                  >
                    <span className={`inline-flex items-center justify-center w-[14px] h-[14px] ring-1 ${allSegSelected ? "bg-orange ring-orange text-navy" : "ring-white/30 text-transparent"}`}>
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                        <path d="M2 5.2L4 7.2L8 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span className="font-medium uppercase tracking-wider">Все</span>
                  </button>
                  {CERT_SEGMENTS.map((s) => {
                    const active = segments.includes(s.slug);
                    return (
                      <button
                        key={s.slug}
                        type="button"
                        role="option"
                        aria-selected={active}
                        onClick={() => setSegments((prev) => (prev.includes(s.slug) ? prev.filter((x) => x !== s.slug) : [...prev, s.slug]))}
                        className={`w-full flex items-center gap-3 py-2.5 px-3 text-xs text-left leading-tight transition-colors hover:bg-white/5 ${active ? "text-offwhite" : "text-offwhite/70"}`}
                      >
                        <span className={`inline-flex items-center justify-center w-[14px] h-[14px] shrink-0 ring-1 ${active ? "bg-orange ring-orange text-navy" : "ring-white/30 text-transparent"}`}>
                          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                            <path d="M2 5.2L4 7.2L8 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                        <span>{s.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div>
              <label className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 block mb-3">Текущий органический трафик, визитов / мес</label>
              <div className="flex items-center gap-4 mb-3">
                <input type="range" min={0} max={20000} step={100} value={currentTraffic} onChange={(e) => setCurrentTraffic(Number(e.target.value))} className="w-full accent-orange" />
                <span className="text-sm font-mono tabular-nums text-offwhite min-w-[5rem] text-right">{currentTraffic.toLocaleString("ru-RU")}</span>
              </div>
              <div className="flex justify-between text-[10px] font-mono text-offwhite/30">
                <span>0</span><span>10 000</span><span>20 000</span>
              </div>
            </div>

            <div>
              <label className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 block mb-3">Ваш сайт</label>
              <input
                type="url"
                required
                value={site}
                onChange={(e) => setSite(e.target.value)}
                placeholder="https://example.ru"
                className="w-full bg-navy ring-1 ring-white/10 px-4 py-3 text-sm focus:ring-orange outline-none placeholder:text-offwhite/30"
              />
            </div>

            <button
              type="button"
              onClick={handleCalculate}
              disabled={disabled}
              className="w-full bg-orange text-navy font-medium tracking-tight py-4 px-6 hover:bg-orange/90 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === "loading" ? "Расчёт..." : "Рассчитать потенциал"}
            </button>
            <p className="text-center text-[11px] text-offwhite/40">
              После нажатия на кнопку вы получите предварительный расчёт
            </p>
            {status === "error" && errorMsg && (
              <div className="text-xs text-orange bg-orange/10 ring-1 ring-orange/30 px-3 py-2">{errorMsg}</div>
            )}
            <div className="pt-6 border-t border-white/10 text-[10px] font-mono uppercase tracking-widest text-orange">
              → Данные Яндекс Wordstat · обновляются ежемесячно
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-8 space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-white/10 ring-1 ring-white/10">
            <CalcResult label="Потенциальный трафик" value={metrics?.potentialTraffic ?? 0} note="посетителей сайта / мес" placeholder={isPlaceholder} />
            <CalcResult label="Потенциал роста трафика" value={metrics?.additionalTraffic ?? 0} note="возможный прирост / мес" placeholder={isPlaceholder} />
            <CalcResult label="Потенциальный спрос" value={metrics?.commercialDemand ?? 0} note="поисковых запросов / мес" placeholder={isPlaceholder} />
            <CalcResult label="Текущие заявки" value={metrics?.currentLeads ?? 0} note="заявок сейчас / мес" placeholder={isPlaceholder} />
            <CalcResult label="Потенциальные заявки" value={metrics?.additionalLeads ?? 0} note="дополнительных заявок / мес" placeholder={isPlaceholder} />
            <CalcResult label="Прогноз заявок / мес" value={metrics?.forecastLeads ?? 0} note="прогноз на плато SEO" accent placeholder={isPlaceholder} />
          </div>

          <div className="bg-surface ring-1 ring-white/10 p-4 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40">{configLine}</span>
            {data?.meta && (
              <span className="text-[10px] font-mono uppercase tracking-widest text-orange">
                {data.meta.cacheHit ? "из кэша" : "свежий расчёт"}
                {data.updatedAt ? ` · ${new Date(data.updatedAt).toLocaleDateString("ru-RU")}` : ""}
              </span>
            )}
          </div>

          <div className="bg-surface ring-1 ring-white/10 p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40">Прогноз трафика · 12 месяцев</span>
              <span className="text-[10px] font-mono uppercase tracking-widest text-orange">SEO plateau</span>
            </div>
            <ForecastChart data={forecast} />
            {status === "success" && (metrics?.potentialTraffic ?? 0) < currentTraffic && (
              <div className="mt-6 p-5 md:p-6 bg-orange/5 ring-1 ring-orange/30 rounded-lg flex flex-col md:flex-row md:items-center gap-4 justify-between">
                <p className="text-sm text-offwhite/80 leading-relaxed">
                  Ваш случай требует индивидуальной оценки — расчётный потенциал оказался ниже указанного текущего трафика, оставьте заявку и мы бесплатно проверим данные вручную.
                </p>
                <Bitrix24Button form={B24_CLICK_FORM} loader={B24_CLICK_LOADER} className="bg-orange text-navy font-medium tracking-tight py-3 px-6 hover:bg-orange/90 transition-colors whitespace-nowrap">
                  Анализ трафика
                </Bitrix24Button>
              </div>
            )}
          </div>

          {isPlaceholder && (
            <div className="bg-surface ring-1 ring-white/10 p-6 text-sm text-offwhite/60">
              Выберите регионы продвижения и направления услуг, задайте текущий трафик и укажите сайт —
              прогноз строится на реальных данных Яндекс Wordstat.
            </div>
          )}
        </div>
      </div>

      <CalculatorLeadCTA />
    </Section>
  );
}

function CalcResult({ label, value, note, accent, placeholder }: { label: string; value: number; note: string; accent?: boolean; placeholder?: boolean }) {
  const animated = useCountUp(value ?? 0, { duration: 900 });
  const rendered = placeholder ? "—" : Math.round(animated).toLocaleString("ru-RU");
  return (
    <div className={`bg-navy p-6 relative overflow-hidden ${accent ? "ring-1 ring-orange/40" : ""}`}>
      {accent && <div className="absolute top-0 left-0 right-0 h-0.5 bg-orange" />}
      <div className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 mb-4">{label}</div>
      <div className={`text-2xl md:text-3xl font-medium tracking-tighter tabular-nums ${accent ? "text-orange" : "text-offwhite"}`}>{rendered}</div>
      <div className="text-[10px] uppercase tracking-widest text-offwhite/40 mt-3">{note}</div>
    </div>
  );
}

function ForecastChart({ data }: { data: number[] }) {
  const max = Math.max(...data, 1);
  const w = 100, h = 40;
  const points = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - (v / max) * (h - 4) - 2}`).join(" ");
  return (
    <div className="relative h-40">
      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="w-full h-full">
        <defs>
          <linearGradient id="fcCert" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#FF6B1A" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#FF6B1A" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon fill="url(#fcCert)" points={`0,${h} ${points} ${w},${h}`} />
        <polyline fill="none" stroke="#FF6B1A" strokeWidth="0.8" points={points} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div className="absolute inset-x-0 bottom-0 flex justify-between text-[9px] font-mono text-offwhite/30">
        {data.map((_, i) => (<span key={i}>M{i + 1}</span>))}
      </div>
    </div>
  );
}


function CalculatorLeadCTA() {
  return (
    <div className="mt-10 md:mt-14">
      <div className="bg-surface ring-1 ring-orange/30 rounded-2xl p-5 sm:p-8 md:p-12 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-orange/10 blur-3xl pointer-events-none" />
        <div className="relative grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-6 lg:gap-10 items-center">
          <Reveal>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-orange mb-4">// Что дальше</div>
              <h3 className="text-[1.35rem] sm:text-2xl md:text-3xl font-black uppercase tracking-tight leading-[1.15] text-balance">
                Проверим предварительную оценку на данных вашего проекта
              </h3>
              <p className="mt-4 text-sm md:text-base text-offwhite/60">
                На экспертном разборе учтем приоритетные документы, категории продукции, текущий сайт и конкурентов.
              </p>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <Bitrix24Button form={B24_EXPERT_FORM} loader={B24_EXPERT_LOADER} className="w-full lg:w-auto inline-flex items-center justify-center gap-2 bg-orange hover:bg-orange/90 text-white font-semibold text-sm sm:text-base md:text-lg px-4 sm:px-6 md:px-8 py-3.5 sm:py-4 md:py-5 rounded-lg transition-all shadow-lg shadow-orange/20 hover:shadow-orange/40 hover:-translate-y-0.5 text-center leading-tight">
              <span>Записаться на экспертный разбор</span> <span aria-hidden>→</span>
            </Bitrix24Button>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

/* ============ 9. Work stages ============ */
function WorkStages() {
  const stages = [
    { t: "Экспертная диагностика", d: "Изучаем бизнес, роли компании и партнеров, услуги, сайт, аналитику и поисковый спрос." },
    { t: "Стратегия развития", d: "Определяем точки роста, KPI, приоритетные документы и категории продукции." },
    { t: "Развитие структуры сайта", d: "Проектируем страницы под значимые сочетания документа, продукции и задачи клиента." },
    { t: "Развитие контента", d: "Создаем коммерческие и экспертные материалы, которые помогают понять процесс и принять решение." },
    { t: "Рост поисковой видимости", d: "Расширяем охват целевых коммерческих запросов." },
    { t: "Рост квалифицированных заявок", d: "Оцениваем обращения, причины нецелевых лидов, CRM-статусы и сделки." },
  ];
  return (
    <Section id="Этапы" tag="Из чего состоит работа" title="Пошаговая работа над ростом количества квалифицированных заявок">
      <Reveal>
        <p className="text-base md:text-lg text-offwhite/75 leading-relaxed mb-10">
          Мы не начинаем с продвижения одной общей страницы. Мы последовательно выстраиваем систему,
          которая позволяет сайту охватывать больше целевых сценариев и масштабироваться вместе
          с фактическими направлениями бизнеса.
        </p>
      </Reveal>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {stages.map((s, i) => (
          <Reveal key={s.t} delay={i * 80}>
            <div className="bg-surface ring-1 ring-white/10 p-6 md:p-8 h-full hover:ring-orange/40 transition-colors relative">
              <div className="absolute -top-3 left-6 bg-navy px-3 py-1 ring-1 ring-orange text-orange text-[10px] font-mono">
                ЭТАП {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="text-base md:text-lg font-bold uppercase tracking-tight mb-3 mt-3">{s.t}</h3>
              <p className="text-sm text-offwhite/70 leading-relaxed">{s.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal delay={200}>
        <p className="mt-10 text-sm md:text-base text-orange leading-relaxed">
          Каждый следующий этап усиливает предыдущий и постепенно превращает сайт в стабильный канал
          привлечения квалифицированных заявок.
        </p>
      </Reveal>
    </Section>
  );
}

/* ============ 10. Benefits ============ */
function Benefits() {
  const cards = [
    { t: "Больше квалифицированных заявок", d: "Сайт приводит обращения по приоритетным документам, категориям продукции и бизнес-задачам." },
    { t: "Масштабируемая структура", d: "Новое подтвержденное направление становится дополнительной точкой входа." },
    { t: "Меньше зависимости от рекламы", d: "Органический поиск постепенно формирует собственный накопительный поток обращений." },
    { t: "Рост доверия", d: "Прозрачные роли, процесс, доказательства и экспертные материалы помогают принять решение." },
    { t: "Меньше нецелевых запросов", d: "Квалифицирующие формы собирают сведения о продукции и задаче до разговора с менеджером." },
    { t: "Аналитика до сделки", d: "Маркетинг видит не только формы, но и качество лида, статус и результат продажи." },
  ];
  return (
    <Section id="Результат" tag="Что получит бизнес" title="Вы получаете не позиции, а работающий канал привлечения квалифицированных заявок">
      <Reveal>
        <p className="text-base md:text-lg text-offwhite/75 leading-relaxed mb-10">
          Мы помогаем превратить сайт сертификационного центра в цифровую систему продаж, которая
          охватывает реальные сценарии поиска, объясняет сложную услугу, формирует доверие
          и собирает данные для первичной квалификации проекта.
        </p>
      </Reveal>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((c, i) => (
          <Reveal key={c.t} delay={i * 80}>
            <div className="bg-surface ring-1 ring-white/10 p-6 md:p-8 h-full hover:ring-orange/40 hover:-translate-y-1 transition-all group">
              <div className="w-10 h-10 grid place-items-center bg-orange/10 ring-1 ring-orange/30 text-orange text-xs font-mono mb-6 group-hover:bg-orange group-hover:text-navy transition-colors">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="text-base md:text-lg font-bold uppercase tracking-tight mb-3">{c.t}</h3>
              <p className="text-sm text-offwhite/70 leading-relaxed">{c.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ============ 12. Why Reactivno ============ */
function WhyReactivno() {
  const rows: [string, string][] = [
    ["Продвигает набор запросов и общий трафик.", "Строит карту спроса и развивает квалифицированные B2B-заявки по приоритетным направлениям."],
    ["Проводит типовой аудит сайта.", "Анализирует роль центра, компетенции, экономику проекта и критерии целевого лида."],
    ["Развивает одну страницу «Сертификация».", "Проектирует систему страниц по документам, категориям продукции и сценариям клиента."],
    ["Показывает отчет по позициям.", "Связывает видимость и трафик с обращениями, качеством лидов и сделками."],
    ["Использует общие тексты и обещания.", "Создает экспертные материалы, проверяемые доказательства и корректные границы ответственности."],
  ];
  return (
    <Section id="ПочемуМы" tag="Почему выбирают Re:активно" title="Почему сертификационные центры выбирают Re:активно">
      <Reveal>
        <p className="text-base md:text-lg text-offwhite/75 leading-relaxed mb-10">
          Большинство агентств начинают работу с ключевых слов и технического аудита. Мы начинаем
          с понимания бизнес-модели, фактических ролей, приоритетных документов, категорий продукции,
          экономики проекта и того, как клиент принимает решение.
        </p>
      </Reveal>
      <div className="ring-1 ring-white/10 overflow-hidden">
        <div className="grid grid-cols-2 bg-navy-deep/60">
          <div className="p-4 md:p-6 text-[10px] md:text-xs font-mono uppercase tracking-widest text-offwhite/40 border-r border-white/10">
            Обычный подход
          </div>
          <div className="p-4 md:p-6 text-[10px] md:text-xs font-mono uppercase tracking-widest text-orange bg-orange/5">
            Отраслевой продукт Re:активно
          </div>
        </div>
        {rows.map(([a, b], i) => (
          <Reveal key={a} delay={i * 60}>
            <div className="grid grid-cols-2 border-t border-white/5">
              <div className="p-4 md:p-6 text-sm text-offwhite/60 border-r border-white/10">{a}</div>
              <div className="p-4 md:p-6 text-sm text-offwhite/95 bg-orange/5 font-medium">{b}</div>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal delay={200}>
        <blockquote className="mt-10 bg-surface ring-1 ring-orange/30 p-6 md:p-10">
          <p className="text-lg md:text-2xl font-bold uppercase tracking-tight leading-snug text-balance">
            «Мы не начинаем работу с обещаний. Мы начинаем ее с понимания вашего бизнеса, поискового
            спроса и расчета потенциала роста».
          </p>
        </blockquote>
      </Reveal>
    </Section>
  );
}

/* ============ Cases ============ */
function Cases() {
  return (
    <Section id="Кейсы" tag="Кейсы" title="Это уже работает">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {CERTIFICATION_CASES.map((c, i) => (
          <Reveal key={c.slug} delay={i * 120}>
            <div className="bg-surface ring-1 ring-white/10 p-8 flex flex-col justify-between min-h-[380px] h-full group hover:ring-orange/40 transition-all duration-300 hover:-translate-y-1">
              <div>
                <div className="inline-block px-2 py-1 bg-orange/10 text-orange text-[10px] font-mono uppercase tracking-widest mb-6">{c.tag}</div>
                <h3 className="text-xl md:text-2xl font-bold uppercase tracking-tighter mb-8">{c.name}</h3>
                <div className="space-y-4 border-t border-white/10 pt-6">
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 mb-1">Было</div>
                    <div className="text-base font-medium text-offwhite/60">{c.before}</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 mb-1">Сделали</div>
                    <div className="text-xs text-offwhite/70">
                      {c.slug === "razvitie-sushchestvuyushchego-sayta"
                        ? "Аналитика → структура → коммерческие страницы → формы → CRM"
                        : "Спрос → архитектура → разработка → аналитика → продвижение"}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-orange mb-1">Результат</div>
                    <div className="text-base font-medium">{c.after}</div>
                  </div>
                </div>
              </div>
              <div className="mt-8">
                <div className="mb-6">
                  <div className="text-5xl font-medium text-orange tracking-tighter tabular-nums">{c.metric}</div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 mt-2">{c.note}</div>
                </div>
                <Link to={`/seo/certification-centers/cases/${c.slug}`} className="btn-orange w-full justify-center">
                  Подробнее →
                </Link>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ============ 13. Team ============ */
function Team() {
  const seo = [
    { name: "Анастасия", role: "Стратегия · Руководитель SEO-отдела", desc: "Выстраивает стратегию поискового продвижения так, чтобы SEO приносило прибыль, а не просто трафик.", photo: anastasiyaPhoto },
    { name: "Антон", role: "SEO · Тим лид", desc: "Работает с техническим и коммерческим SEO, выстраивает семантику и управляет ростом видимости.", photo: antonPhoto },
  ];
  const dev = [
    { name: "Елена-Лилиана", role: "Проектный менеджер", desc: "Координирует команду и следит за тем, чтобы проект двигался по плану и по срокам.", photo: elenaPhoto },
    { name: "Ярослав", role: "Разработка · Lead Веб-разработчик", desc: "Обеспечивает скорость, безопасность, техническую устойчивость и готовность сайта к масштабированию.", photo: yaroslavPhoto },
  ];
  return (
    <Section id="Команда" tag="Команда" title="С вами работает команда, а не «один специалист»">
      <div className="max-w-4xl mx-0 space-y-14">
        <TeamGroup label="ПОИСКОВАЯ ОПТИМИЗАЦИЯ (SEO)" members={seo} />
        <TeamGroup label="РАЗРАБОТКА" members={dev} />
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
      <div className="grid-2col">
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

/* ============ 14. FAQ ============ */
function FAQ() {
  const items = [
    {
      q: "Когда появятся первые результаты?",
      a: "Срок зависит от исходного состояния сайта, конкуренции, объема структуры и скорости внедрения. Первые изменения становятся заметны после технических и структурных улучшений, а основной эффект накапливается по мере развития страниц и видимости. Перед стартом формируем реалистичную дорожную карту.",
    },
    {
      q: "Можно ли работать с существующим сайтом?",
      a: "Да. Сначала оцениваем техническое состояние, структуру и ограничения платформы. Если сайт позволяет масштабировать коммерческие разделы, развиваем его. Если нет — предлагаем варианты без автоматического требования полной переработки.",
    },
    {
      q: "Нужна ли отдельная страница под каждый документ?",
      a: "Нет. Страница создается только при наличии самостоятельного поискового спроса, отдельного предложения и достаточного полезного содержания. Массовая генерация дублей не используется.",
    },
    {
      q: "Можно ли одновременно развивать разные документы и категории продукции?",
      a: "Да, если они соответствуют фактическим услугам, компетенциям компании и поисковому спросу. Приоритеты определяются после анализа бизнеса и коммерческого потенциала.",
    },
    {
      q: "Будет ли сайт автоматически определять, какой документ нужен клиенту?",
      a: "Нет. Страница и форма помогают собрать исходные данные и направить задачу эксперту. Окончательный вывод о применимых требованиях нельзя подменять автоматическим маркетинговым расчетом.",
    },
    {
      q: "Какие показатели используются для оценки результата?",
      a: "Целевая видимость и органический трафик, количество обращений, доля квалифицированных лидов, конверсия страниц, стоимость привлечения и CRM-статусы до сделки.",
    },
    {
      q: "Что потребуется от нашей компании?",
      a: "Перечень услуг, информация о роли компании и партнеров, приоритетные категории продукции, критерии целевой заявки, доступы к сайту и аналитике. Отраслевые формулировки перед публикацией подтверждает специалист центра.",
    },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Section id="FAQ" tag="Часто задаваемые вопросы" title="Частые вопросы">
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

/* ============ 15. Final CTA ============ */
function FinalCTA() {
  const perks = [
    "изучим структуру сайта и перечень услуг;",
    "покажем, какие документы, категории продукции и сценарии спроса не охвачены;",
    "оценим качество текущих точек входа и форм;",
    "определим основные направления развития;",
    "подготовим рекомендации по структуре, контенту и аналитике.",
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
              Узнайте, какой потенциал роста есть у вашего <span className="text-orange">сертификационного центра</span>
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
              После встречи вы получите понятное представление о текущей ситуации и возможностях
              развития без гарантии фиксированного результата и без каких-либо обязательств.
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

/* ============ Articles ============ */
const CERT_ARTICLE_ORDER = [
  "kak-klienty-ishchut-sertifikaciyu-produkcii",
  "kak-rasschitat-potencial-seo-sertifikacionnogo-centra",
  "pochemu-sayt-sertifikacionnogo-centra-ne-prinosit-zayavki",
  "struktura-sayta-sertifikacionnogo-centra",
  "menshe-netselevyh-zayavok-sertifikaciya",
  "seo-i-yandex-direct-dlya-sertifikacionnogo-centra",
  "stranitsy-pod-dokumenty-i-kategorii-produkcii",
  "15-oshibok-saytov-sertifikacionnyh-centrov",
  "sayt-sertifikacionnogo-centra-doverie",
  "sayt-sertifikacionnogo-centra-prognoziruemyy-kanal",
];

function Articles() {
  const trackRef = useRef<HTMLDivElement>(null);
  const articles = CERT_ARTICLE_ORDER.map((s) =>
    BLOG_ARTICLES.find((a) => a.slug === s),
  ).filter(Boolean) as typeof BLOG_ARTICLES;

  const scroll = (dir: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".water-article-card");
    const step = (card?.clientWidth || el.clientWidth / 3) + 24;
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
    <section id="Статьи" className="py-12 md:py-20 px-6 border-t border-white/5 bg-navy-deep/40">
      <div className="max-w-[1600px] mx-auto">
        <Reveal>
          <div className="mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="min-w-0">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-orange block mb-4">// Экспертиза</span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter leading-[0.95] text-balance">
                Материалы для сертификационных центров
              </h2>
            </div>
            <p className="text-sm text-offwhite/60 min-w-0">
              Практические материалы по поисковой оптимизации, структуре сайта, качеству заявок и аналитике для сертификационных центров.
            </p>
          </div>
        </Reveal>

        <div className="flex items-center justify-end gap-3 mb-4">
          <Link
            to="/articles?category=SEO%20%D0%B4%D0%BB%D1%8F%20%D1%81%D0%B5%D1%80%D1%82%D0%B8%D1%84%D0%B8%D0%BA%D0%B0%D1%86%D0%B8%D0%BE%D0%BD%D0%BD%D1%8B%D1%85%20%D1%86%D0%B5%D0%BD%D1%82%D1%80%D0%BE%D0%B2"
            className="btn-orange inline-flex"
            style={{ fontSize: "0.8rem", padding: "0.55rem 1.1rem" }}
          >
            Все статьи →
          </Link>
          <button
            type="button"
            onClick={() => scroll("left")}
            aria-label="Назад"
            className="w-11 h-11 rounded-md bg-surface ring-1 ring-white/10 hover:ring-orange/50 hover:text-orange text-offwhite/80 transition-colors flex items-center justify-center"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => scroll("right")}
            aria-label="Вперёд"
            className="w-11 h-11 rounded-md bg-surface ring-1 ring-white/10 hover:ring-orange/50 hover:text-orange text-offwhite/80 transition-colors flex items-center justify-center"
          >
            →
          </button>
        </div>

        <div
          ref={trackRef}
          className="flex gap-6 overflow-x-auto pb-4 -mx-6 px-6"
          style={{
            scrollSnapType: "x mandatory",
            scrollbarWidth: "none",
            WebkitOverflowScrolling: "touch",
          }}
        >
          {articles.map((a, i) => (
            <Reveal
              key={a.slug}
              delay={i * 80}
              className="water-article-card flex-shrink-0"
            >
              <Link
                to={`/blog/${a.slug}`}
                className="group flex h-full min-h-[280px] flex-col bg-surface ring-1 ring-white/10 hover:ring-orange/40 p-7 rounded-md transition-all hover:-translate-y-0.5"
                style={{ scrollSnapAlign: "start" }}
              >
                <div className="text-[10px] font-mono uppercase tracking-widest text-orange mb-5">
                  SEO
                </div>
                <h3 className="text-lg md:text-xl font-bold leading-snug tracking-tight mb-3 group-hover:text-orange transition-colors">
                  {a.title}
                </h3>
                <p className="text-sm text-offwhite/60 leading-relaxed line-clamp-4">
                  {a.excerpt}
                </p>
                <div className="mt-auto pt-6 text-[11px] font-mono uppercase tracking-widest text-orange group-hover:translate-x-1 transition-transform">
                  Читать →
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ Page ============ */
export default function SeoCertificationCentersPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
    const prevTitle = document.title;
    document.title = "Поисковая оптимизация (SEO) для сертификационных центров | Re:активно";
    const meta = document.querySelector('meta[name="description"]');
    const prevDesc = meta?.getAttribute("content") ?? null;
    if (meta) {
      meta.setAttribute(
        "content",
        "Прогнозируемый канал квалифицированных заявок для сертификационных центров: расчет потенциала спроса, структура сайта под документы и категории продукции, KPI и дорожная карта.",
      );
    }
    return () => {
      document.title = prevTitle;
      if (meta && prevDesc !== null) meta.setAttribute("content", prevDesc);
    };
  }, []);

  return (
    <div className="min-h-screen bg-navy text-offwhite overflow-x-hidden">
      <SiteHeader variant="subpage" />
      <Breadcrumbs />
      <Hero />
      <ForWhom />
      <LosingDemand />
      <Recognize />
      <WhyItHappens />
      <HowWeSolve />
      <PreProjectForecast />

      <Calculator />

      <WorkStages />
      <Benefits />
      <WhyReactivno />
      <Cases />
      <Team />
      <FAQ />
      <FinalCTA />
      <Articles />
      <SiteFooter />
    </div>
  );
}
