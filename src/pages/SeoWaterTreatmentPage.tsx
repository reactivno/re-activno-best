import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useReveal, useCountUp } from "@/hooks/use-reveal";
import { BLOG_ARTICLES } from "@/lib/blogArticles";
import { CASES } from "@/lib/waterCases";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import BitrixForm from "@/components/BitrixForm";
import TeamCompact from "@/components/sections/TeamCompact";
const anastasiyaPhoto = { url: "/images/team/anastasiya.webp" };
const natalyaPhoto = { url: "/images/team/natalya.webp" };
const antonPhoto = { url: "/images/team/anton.jpg" };
const elenaPhoto = { url: "/images/team/elena.png" };
const yaroslavPhoto = { url: "/images/team/yaroslav.webp" };

const B24_FORM_ID = "click/238/whhdbh";
const B24_LOADER_URL = "https://cdn-ru.bitrix24.ru/b2952919/crm/form/loader_238.js";

function Bitrix24Button({ children, className }: { children: ReactNode; className: string }) {
  return (
    <>
      <BitrixForm src={B24_LOADER_URL} data={B24_FORM_ID} />
      <button type="button" data-b24-form={B24_FORM_ID} className={className}>
        {children}
      </button>
    </>
  );
}

function Bitrix24InlineForm() {
  return (
    <div className="w-full min-h-[520px] bg-navy/40 ring-1 ring-white/10 rounded-2xl p-2 md:p-3">
      <BitrixForm src={B24_LOADER_URL} data="inline/238/whhdbh" />
    </div>
  );
}

/* ============ Reveal ============ */
function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const { ref, shown } = useReveal();
  return (
    <div
      ref={ref}
      className={`reveal ${shown ? "reveal-in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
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
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-offwhite/40">— КОНТЕКСТ</span>
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-orange">· SEO</span>
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-offwhite/40">· САЙТЫ</span>
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-offwhite/40">· АНАЛИТИКА</span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <Reveal delay={80}>
              <h1 className="text-[2rem] sm:text-[2.25rem] md:text-5xl lg:text-6xl font-bold uppercase leading-[1.05] tracking-tight text-balance">
                Приводим клиентов на <span className="text-orange">водоочистку</span> – от поиска до заявки                
              </h1>
            </Reveal>
            <Reveal delay={180}>
              <p className="mt-5 md:mt-8 text-sm md:text-base lg:text-lg text-offwhite/60 leading-relaxed">
                Строим систему привлечения через поисковый спрос: анализ воды, обезжелезивание,
                умягчение, промышленная водоподготовка. До начала работ считаем потенциал,
                фиксируем KPI в договоре и берём на себя ответственность за результат.
              </p>
            </Reveal>
            <Reveal delay={280}>
              <div className="mt-8 md:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <a href="#calc-section" className="group inline-flex items-center justify-center gap-3 bg-orange text-white text-sm sm:text-base font-bold px-5 sm:px-8 py-3 sm:py-4 rounded-xl w-full sm:w-auto hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(255,107,26,0.35)] shadow-[0_4px_20px_rgba(255,107,26,0.3)] transition-all">
                  Рассчитать потенциал проекта
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </a>
                <span className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 text-center sm:text-left">
                  Без обязательств · 3 минуты
                </span>
              </div>
            </Reveal>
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

function HeroDashboard() {
  const rows = [
    { l: "Текущий органический трафик", v: 640, unit: "визитов / мес", spark: [3, 4, 3, 5, 4, 5, 6, 6], color: "rgba(245,247,250,0.4)" },
    { l: "Потенциал рынка", v: 18400, unit: "запросов / мес", spark: [2, 4, 6, 8, 10, 13, 16, 18], color: "#FF6B1A" },
    { l: "Прогноз трафика", v: 6450, unit: "визитов / мес", spark: [1, 2, 3, 4, 5, 5, 6, 6], color: "#FF6B1A" },
    { l: "Прогноз заявок", v: 155, unit: "обращений / мес", spark: [1, 2, 2, 3, 4, 5, 6, 7], color: "#FF6B1A" },
    { l: "KPI проекта", v: 210, unit: "заявок к M12", spark: [1, 2, 3, 5, 7, 10, 14, 18], color: "#FF6B1A", accent: true },
  ];

  return (
    <div className="bg-surface ring-1 ring-white/10 rounded-md p-4 md:p-5 shadow-2xl shadow-black/40">
      <div className="flex items-center justify-between mb-4 md:mb-5">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 bg-orange rounded-full animate-pulse" />
          <span className="text-[10px] font-mono uppercase tracking-widest text-offwhite/50">
            Проект · Водоочистка / Москва
          </span>
        </div>
        <span className="text-[10px] font-mono uppercase tracking-widest text-offwhite/30">LIVE</span>
      </div>
      <div className="divide-y divide-white/5">
        {rows.map((r, i) => (
          <HeroRow key={r.l} {...r} delay={i * 120} />
        ))}
      </div>
      <div className="mt-4 md:mt-5 pt-4 md:pt-5 border-t border-white/5 flex items-center justify-between text-[10px] font-mono uppercase tracking-widest">
        <span className="text-offwhite/40">Модель на 40+ проектов ниши</span>
        <span className="text-orange">→ детальный расчёт</span>
      </div>
    </div>
  );
}

function HeroRow({ l, v, unit, spark, color, accent, delay }: { l: string; v: number; unit: string; spark: number[]; color: string; accent?: boolean; delay: number }) {
  const { ref, shown } = useReveal();
  const val = useCountUp(v, { start: shown, duration: 1400 });
  const max = Math.max(...spark);
  const min = Math.min(...spark);
  const w = 100, h = 24;
  const pts = spark
    .map((sv, i) => `${(i / (spark.length - 1)) * w},${h - ((sv - min) / (max - min || 1)) * (h - 2) - 1}`)
    .join(" ");
  return (
    <div ref={ref} className="py-3 grid grid-cols-12 items-center gap-3">
      <div className="col-span-5">
        <div className="text-[11px] uppercase tracking-wide text-offwhite/60">{l}</div>
        <div className="text-[9px] font-mono uppercase tracking-widest text-offwhite/30 mt-0.5">{unit}</div>
      </div>
      <div className="col-span-4">
        <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="w-full h-6">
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
      <div className={`col-span-3 text-right tabular-nums font-mono ${accent ? "text-orange" : "text-offwhite"} text-sm md:text-base`}>
        {Math.round(val).toLocaleString("ru-RU")}
      </div>
    </div>
  );
}

/* ============ Section shell ============ */
function Section({ id, tag, title, children }: { id: string; tag: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="py-12 md:py-20 px-6 bg-navy">
      <div className="max-w-[1600px] mx-auto">
        <Reveal>
          <div className="mb-14 md:mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 text-[11px] md:text-xs font-mono uppercase tracking-[0.25em] text-orange mb-6">
                <span className="w-4 h-px bg-orange" aria-hidden="true" />
                {tag}
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter leading-[0.95] text-balance">
                {title}
              </h2>
            </div>
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}

function ProofChips({ items }: { items: string[] }) {
  return (
    <div className="mt-8 flex flex-wrap gap-2">
      {items.map((t) => (
        <span key={t} className="inline-flex items-center gap-2 bg-surface ring-1 ring-white/10 px-3 py-1.5 text-[11px] text-offwhite/60">
          <span className="text-orange">✓</span>
          {t}
        </span>
      ))}
    </div>
  );
}

/* ============ Manifesto ============ */
function Manifesto() {
  const lines = [
    "Стоимость рекламы продолжает расти.",
    "Компании инвестируют в маркетинг — и продолжают терять поисковый спрос.",
    "Большинство сайтов не превращают поиск в заявки.",
  ];
  return (
    <section className="px-6 py-14 md:py-24 border-y border-white/5 bg-navy-deep/60">
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-orange">// Контекст рынка</span>
        </Reveal>
        <div className="mt-10 space-y-6">
          {lines.map((t, i) => (
            <Reveal key={t} delay={i * 150}>
              <p className="text-3xl md:text-5xl font-bold uppercase tracking-tighter leading-[1.05] text-balance">{t}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============ Self-check ============ */
function SelfCheck() {
  const initial = [true, true, false, true, false];
  const [checks, setChecks] = useState(initial);
  const items = [
    "Заявки нестабильны — то густо, то пусто",
    "Стоимость лида в контексте растёт каждый квартал",
    "Сайт выглядит как каталог оборудования, а не как решение",
    "Нет экспертного контента про анализ воды и обезжелезивание",
    "Из SEO почти нет заявок — только брендовые запросы",
  ];
  const score = checks.filter(Boolean).length;
  return (
    <Section id="Симптомы" tag="Самопроверка" title="Узнали хотя бы 2–3 пункта — потенциал роста уже есть">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <Reveal className="md:col-span-8">
          <div className="bg-surface ring-1 ring-white/10 p-8 h-full">
            <div className="space-y-1">
              {items.map((t, i) => (
                <label key={i} className="flex items-center gap-4 py-3 border-b border-white/5 last:border-b-0 cursor-pointer group">
                  <button
                    type="button"
                    onClick={() => setChecks((c) => c.map((v, idx) => (idx === i ? !v : v)))}
                    className={`size-5 shrink-0 rounded-sm ring-1 transition-all ${
                      checks[i] ? "bg-destructive/80 ring-destructive" : "bg-transparent ring-white/20 group-hover:ring-destructive/50"
                    } grid place-items-center`}
                    aria-pressed={checks[i]}
                  >
                    {checks[i] && (
                      <svg viewBox="0 0 12 12" className="w-3 h-3 text-navy" fill="none" stroke="currentColor" strokeWidth="2.4">
                        <path d="M2 6l3 3 5-6" />
                      </svg>
                    )}
                  </button>
                  <span className="text-sm text-offwhite/80">{t}</span>
                  <span className={`ml-auto text-[10px] font-mono uppercase tracking-widest ${checks[i] ? "text-destructive" : "text-offwhite/20"}`}>
                    {checks[i] ? "симптом" : "норма"}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal className="md:col-span-4" delay={150}>
          <div className="bg-surface ring-1 ring-white/10 p-8 h-full flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40">Симптомов из 5</span>
              <div className="text-6xl font-medium tracking-tighter tabular-nums mt-2">
                {score}<span className="text-offwhite/30 text-3xl">/5</span>
              </div>
              <div className="mt-4 h-1 bg-white/5">
                <div className="h-full bg-destructive transition-all duration-500" style={{ width: `${(score / 5) * 100}%` }} />
              </div>
            </div>
            <div className="mt-8 text-xs text-offwhite/60 leading-relaxed">
              {score < 2 && "У вас всё выстроено. Обсудим только точки роста."}
              {score >= 2 && score < 4 && "Есть где вырасти. Начнём с расчёта потенциала."}
              {score >= 4 && "Классическая картина. Мы знаем, как это устроить иначе."}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/* ============ For whom ============ */
function ForWhom() {
  const items = [
    { code: "01", title: "Частные дома и коттеджи", desc: "Комплексные системы для загородного жилья.", bullets: ["Длинный цикл сделки (2–6 нед.)", "Обязательный анализ воды", "Проектирование и монтаж", "Сервисное обслуживание", "Высокий LTV — 3–5 лет"] },
    { code: "02", title: "Квартиры", desc: "Питьевые системы, обратный осмос, замена картриджей.", bullets: ["Короткий цикл (1–3 дня)", "Массовый спрос", "Плановая замена расходников", "Апсейл на пре-фильтрацию", "LTV — 2–3 года"] },
    { code: "03", title: "Скважины и колодцы", desc: "Обезжелезивание, умягчение, обеззараживание.", bullets: ["Обязательный анализ воды", "Кессон / приямок / котельная", "Пусконаладка", "Сезонность спроса", "Крупный средний чек"] },
    { code: "04", title: "Промышленная водоподготовка", desc: "Проекты для производств, котельных, пищёвки, фармы.", bullets: ["Тендерный цикл 3–9 мес.", "Проектная документация", "Пусконаладка и обучение", "Сервисный контракт", "Максимальный LTV"] },
    { code: "05", title: "Монтажные организации", desc: "Инсталляция и пусконаладка систем.", bullets: ["Работа с проектировщиками", "Загрузка бригад", "Гарантийный сервис", "Кросс-продажи оборудования"] },
    { code: "06", title: "Сервисное обслуживание", desc: "Замена фильтрующих элементов и аварийные выезды.", bullets: ["Абонентские договоры", "Плановые ТО", "Аварийные выезды", "Регулярный доход от базы"] },
    { code: "07", title: "Лаборатории анализа воды", desc: "Выездная диагностика и лабораторные протоколы.", bullets: ["Входная точка воронки", "Быстрая сделка", "Апсейл на оборудование", "Постоянные корпоративные клиенты"] },
    { code: "08", title: "Дилеры оборудования", desc: "Компании, торгующие водоочистным оборудованием.", bullets: ["Каталог 500+ SKU", "B2B и B2C сегменты", "Партнёрская сеть монтажников", "Складская логистика"] },
  ];
  return (
    <Section id="Продукт" tag="Сегменты" title="Продукт разработан для компаний по водоочистке">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 ring-1 ring-white/5">
        {items.map((it, i) => (
          <Reveal key={it.code} delay={(i % 4) * 80}>
            <div className="bg-navy p-6 md:p-8 h-full group hover:bg-surface transition-all duration-300 relative">
              <div className="flex items-baseline justify-between mb-6">
                <span className="text-[10px] font-mono uppercase tracking-widest text-white/30">{it.code}</span>
                <div className="h-px flex-1 ml-4 bg-white/5 group-hover:bg-orange/40 transition-colors" />
              </div>
              <h3 className="text-sm md:text-base font-bold uppercase tracking-tight mb-3">{it.title}</h3>
              <p className="text-sm text-offwhite/60 leading-relaxed mb-4">{it.desc}</p>
              <ul className="space-y-2 pt-3 border-t border-white/5">
                {it.bullets.map((b) => (
                  <li key={b} className="text-sm text-offwhite/80 leading-relaxed flex gap-2">
                    <span className="text-orange">·</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ============ How we fix ============ */
function HowWeFix() {
  const nodes = [
    { t: "Поисковый спрос", d: "Собираем и кластеризуем семантику под все проблемы клиента: от «жёлтая вода из скважины» до «промышленная водоподготовка ТЗ»." },
    { t: "Архитектура сайта", d: "Проектируем структуру как систему ответов, а не каталог. Отдельные посадки под каждый кластер боли и оборудования." },
    { t: "Экспертный контент", d: "Материалы про анализ воды, обезжелезивание, жёсткость, обеззараживание. С расчётами и схемами." },
    { t: "SEO", d: "Технический аудит, скорость, микроразметка, ссылочная стратегия, работа с алгоритмами Яндекс и Google." },
    { t: "Рост доверия", d: "Компания превращается в узнаваемого эксперта ниши. Клиенты приходят подготовленными к сделке." },
    { t: "Рост заявок", d: "Стабильный, прогнозируемый поток обращений на монтаж, сервис и промышленные проекты." },
  ];
  return (
    <Section id="Решение" tag="Наш подход" title="Мы не занимаемся SEO. Мы строим систему получения заявок">
      <div className="relative bg-surface ring-1 ring-white/10 p-6 md:p-10 rounded-sm">
        <div className="relative grid grid-cols-1 md:grid-cols-6 gap-4">
          <div className="hidden md:block absolute left-[8%] right-[8%] top-9 h-px bg-gradient-to-r from-orange/10 via-orange to-orange/10" />
          {nodes.map((n, i) => (
            <Reveal key={n.t} delay={i * 100}>
              <div className="relative">
                <div className="w-10 h-10 grid place-items-center bg-navy ring-1 ring-orange text-orange text-xs font-mono relative z-10 mb-4">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="text-sm font-bold uppercase tracking-tight mb-2">{n.t}</div>
                <div className="text-sm text-offwhite/75 leading-relaxed">{n.d}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <ProofChips items={["Работаем только после оценки проекта", "KPI фиксируются в договоре"]} />
    </Section>
  );
}

/* ============ Calculator ============ */
const CITIES: { id: string; name: string }[] = [
  { id: "1", name: "Москва и Московская область" },
  { id: "10174", name: "Санкт-Петербург и Ленинградская область" },
  { id: "10995", name: "Краснодар и Краснодарский край" },
  { id: "11176", name: "Тюмень и Тюменская область" },
  { id: "11029", name: "Ростов-на-Дону и Ростовская область" },
  { id: "43", name: "Казань" },
  { id: "54", name: "Екатеринбург" },
  { id: "47", name: "Нижний Новгород" },
  { id: "65", name: "Новосибирск" },
  { id: "172", name: "Уфа" },
  { id: "56", name: "Челябинск" },
  { id: "51", name: "Самара" },
  { id: "50", name: "Пермь" },
  { id: "193", name: "Воронеж" },
  { id: "21", name: "Волгоград" },
  { id: "15", name: "Тула" },
];

const OBJECT_TYPES: { value: "houses" | "apartments" | "houses_apartments"; label: string }[] = [
  { value: "houses", label: "Частные дома / коттеджи" },
  { value: "apartments", label: "Квартиры" },
  { value: "houses_apartments", label: "Дома + квартиры" },
];

type ObjectType = (typeof OBJECT_TYPES)[number]["value"];

type WordstatMetrics = {
  commercialDemand: number;
  commercialTraffic: number;
  infoTraffic: number;
  potentialTraffic: number;
  additionalTraffic: number;
  currentLeads: number;
  additionalLeads: number;
  forecastLeads: number;
};

type WordstatSuccess = {
  success: true;
  source?: string;
  updatedAt?: string;
  input?: { cityId?: string; currentTraffic?: number; objectType?: ObjectType };
  metrics: WordstatMetrics;
  config?: { ctr?: number; infoShare?: number; conversionRate?: number };
  meta?: { cacheHit?: boolean; cachedAt?: string };
};

type WordstatError = {
  success: false;
  error?: { code?: string; message?: string };
};

const ERROR_MESSAGES: Record<string, string> = {
  invalid_city: "Такого города нет в справочнике. Выберите другой.",
  invalid_object_type: "Некорректный тип объекта.",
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
  const [cityId, setCityId] = useState<string>("43");
  const [objectType, setObjectType] = useState<ObjectType>("houses_apartments");
  const [currentTraffic, setCurrentTraffic] = useState(600);
  const [site, setSite] = useState<string>("");

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [data, setData] = useState<WordstatSuccess | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const lastClickRef = useRef(0);

  async function handleCalculate() {
    const now = Date.now();
    if (now - lastClickRef.current < 400) return; // debounce
    lastClickRef.current = now;
    setData(null);

    if (!site.trim()) {
      setErrorMsg("Укажите адрес вашего сайта");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setErrorMsg(null);
    const regionTitle = CITIES.find((c) => c.id === cityId)?.name ?? cityId;
    const objectTypeLabel = OBJECT_TYPES.find((o) => o.value === objectType)?.label ?? objectType;
    const body: Record<string, unknown> = {
      cityId,
      segments: [objectType],
      currentTraffic,
      segmentTitles: { [objectType]: objectTypeLabel },
      regionTitle,
      calculator: "Водоочистка",
    };
    if (site.trim()) body.site = site.trim();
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
      try {
        json = (await res.json()) as WordstatSuccess | WordstatError;
      } catch {
        json = null;
      }
      if (!res.ok || !json || json.success !== true) {
        const code = json?.success === false ? json.error?.code : undefined;
        const fallbackCode = code ?? (res.status === 401 ? "unauthorized" : res.status === 429 ? "wordstat_rate_limit" : res.status >= 500 ? "wordstat_unavailable" : "internal_error");
        const msg = ERROR_MESSAGES[fallbackCode] ?? (json?.success === false ? json.error?.message : undefined) ?? "Ошибка расчёта.";
        setErrorMsg(msg);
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

  return (
    <Section id="calc-section" tag="Калькулятор" title="Рассчитайте потенциал SEO для вашей компании">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <Reveal className="lg:col-span-4">
          <div className="bg-surface ring-1 ring-white/10 p-8 space-y-6 h-full">
            <div>
              <label className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 block mb-3">Город</label>
              <select
                value={cityId}
                onChange={(e) => setCityId(e.target.value)}
                className="w-full bg-navy ring-1 ring-white/10 px-4 py-3 text-sm focus:ring-orange outline-none"
              >
                {CITIES.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 block mb-3">Тип объекта</label>
              <select
                value={objectType}
                onChange={(e) => setObjectType(e.target.value as ObjectType)}
                className="w-full bg-navy ring-1 ring-white/10 px-4 py-3 text-sm focus:ring-orange outline-none"
              >
                {OBJECT_TYPES.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 block mb-3">
                Текущий органический трафик, визитов / мес
              </label>
              <div className="flex items-center gap-4 mb-3">
                <input
                  type="range"
                  min={0}
                  max={5000}
                  step={50}
                  value={currentTraffic}
                  onChange={(e) => setCurrentTraffic(Number(e.target.value))}
                  className="w-full accent-orange"
                />
                <span className="text-sm font-mono tabular-nums text-offwhite min-w-[4.5rem] text-right">
                  {currentTraffic.toLocaleString("ru-RU")}
                </span>
              </div>
              <div className="flex justify-between text-[10px] font-mono text-offwhite/30">
                <span>0</span>
                <span>2 500</span>
                <span>5 000</span>
              </div>
            </div>
            <div>
              <label className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 block mb-3">Ваш сайт</label>
              <input
                type="url"
                required
                value={site}
                onChange={(e) => setSite(e.target.value)}
                placeholder="example.ru"
                className="w-full bg-navy ring-1 ring-white/10 px-4 py-3 text-sm focus:ring-orange outline-none"
              />
            </div>

            <button
              type="button"
              onClick={handleCalculate}
              disabled={status === "loading" || !site.trim()}
              className="w-full bg-orange text-navy font-medium tracking-tight py-4 px-6 hover:bg-orange/90 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === "loading" ? "Считаем…" : "Рассчитать"}
            </button>
            <p className="text-center text-[11px] text-offwhite/40">
              После нажатия на кнопку вы получите предварительный расчёт
            </p>

            {status === "error" && errorMsg && (
              <div className="text-xs text-orange bg-orange/10 ring-1 ring-orange/30 px-3 py-2">
                {errorMsg}
              </div>
            )}

            <div className="pt-6 border-t border-white/10 text-[10px] font-mono uppercase tracking-widest text-orange">
              → Данные Яндекс Wordstat · обновляются ежемесячно
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-8 space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-white/10 ring-1 ring-white/10">
            <AnimatedResult label="Потенциальный трафик" value={metrics?.potentialTraffic ?? 0} note="посетителей сайта / мес" placeholder={status !== "success"} />
            <AnimatedResult label="Потенциал роста трафика" value={metrics?.additionalTraffic ?? 0} note="возможный прирост / мес" placeholder={status !== "success"} />
            <AnimatedResult label="Потенциальный спрос" value={metrics?.commercialDemand ?? 0} note="поисковых запросов / мес" placeholder={status !== "success"} />
            <AnimatedResult label="Текущие заявки" value={metrics?.currentLeads ?? 0} note="заявок сейчас / мес" placeholder={status !== "success"} />
            <AnimatedResult label="Потенциальные заявки" value={metrics?.additionalLeads ?? 0} note="дополнительных заявок / мес" placeholder={status !== "success"} />
            <AnimatedResult label="Прогноз заявок / мес" value={metrics?.forecastLeads ?? 0} note="прогноз на плато SEO" accent placeholder={status !== "success"} />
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
                <BitrixForm src="https://cdn-ru.bitrix24.ru/b2952919/crm/form/loader_238.js" data="click/238/whhdbh" />
                <button
                  type="button"
                  data-b24-form="click/238/whhdbh"
                  data-skip-moving="true"
                  className="bg-orange text-navy font-medium tracking-tight py-3 px-6 hover:bg-orange/90 transition-colors whitespace-nowrap"
                >
                  Анализ трафика
                </button>
              </div>
            )}
          </div>

          {status === "idle" && (
            <div className="bg-surface ring-1 ring-white/10 p-6 text-sm text-offwhite/60">
              Заполните поля слева и нажмите «Рассчитать» — прогноз строится на реальных данных Яндекс Wordstat.
            </div>
          )}
        </div>
      </div>

      <CalculatorLeadForm />
    </Section>
  );
}

function AnimatedResult({ label, value, valueDisplay, note, accent, placeholder }: { label: string; value: number; valueDisplay?: string; note: string; accent?: boolean; placeholder?: boolean }) {
  const animated = useCountUp(value, { duration: 900 });
  const rendered = placeholder ? "—" : valueDisplay ?? Math.round(animated).toLocaleString("ru-RU");
  return (
    <div className={`bg-navy p-6 relative overflow-hidden ${accent ? "ring-1 ring-orange/40" : ""}`}>
      {accent && <div className="absolute top-0 left-0 right-0 h-0.5 bg-orange" />}
      <div className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 mb-4">{label}</div>
      <div className={`text-3xl md:text-4xl font-medium tracking-tighter tabular-nums ${accent ? "text-orange" : "text-offwhite"}`}>
        {rendered}
      </div>
      <div className="text-[10px] uppercase tracking-widest text-offwhite/40 mt-3">{note}</div>
    </div>
  );
}


function ForecastChart({ data }: { data: number[] }) {
  const max = Math.max(...data);
  const w = 100, h = 40;
  const points = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - (v / max) * (h - 4) - 2}`).join(" ");
  const areaPoints = `0,${h} ${points} ${w},${h}`;
  return (
    <div className="relative h-40">
      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="w-full h-full">
        <defs>
          <linearGradient id="fc" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#FF6B1A" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#FF6B1A" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon fill="url(#fc)" points={areaPoints} />
        <polyline fill="none" stroke="#FF6B1A" strokeWidth="0.8" points={points} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div className="absolute inset-x-0 bottom-0 flex justify-between text-[9px] font-mono text-offwhite/30">
        {data.map((_, i) => (<span key={i}>M{i + 1}</span>))}
      </div>
    </div>
  );
}

/* ============ Cases ============ */
function Cases() {
  return (
    <Section id="Кейсы" tag="Кейсы" title="Это уже работает">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {CASES.map((c, i) => (
          <Reveal key={c.slug} delay={i * 120}>
            <div className="bg-surface ring-1 ring-white/10 p-8 flex flex-col justify-between min-h-[380px] h-full group hover:ring-orange/40 transition-all duration-300 hover:-translate-y-1">
              <div>
                <div className="inline-block px-2 py-1 bg-orange/10 text-orange text-[10px] font-mono uppercase tracking-widest mb-6">{c.tag}</div>
                <h3 className="text-xl md:text-2xl font-bold uppercase tracking-tighter mb-8">{c.name}</h3>
                <div className="space-y-4 border-t border-white/10 pt-6">
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 mb-1">Было</div>
                    <div className="text-base font-medium text-offwhite/60 tabular-nums">{c.before}</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 mb-1">Сделали</div>
                    <div className="text-xs text-offwhite/70">Расчёт потенциала → структура → контент → SEO</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-orange mb-1">Получили</div>
                    <div className="text-base font-medium tabular-nums">{c.after}</div>
                  </div>
                </div>
              </div>
              <div className="mt-8">
                <div className="flex items-end justify-between mb-6">
                  <div>
                    <div className="text-5xl font-medium text-orange tracking-tighter tabular-nums">{c.metric}</div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 mt-2">{c.note}</div>
                  </div>
                </div>
                <Link
                  to={`/seo/water-treatment/cases/${c.slug}`}
                  className="btn-orange w-full justify-center"
                >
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

/* ============ Team ============ */
function Team() {
  const seo = [
    { name: "Анастасия", role: "Руководитель SEO-отдела", desc: "Выстраивает стратегию поискового продвижения так, чтобы SEO приносило прибыль, а не просто трафик.", photo: anastasiyaPhoto.url },
    { name: "Антон", role: "Тим лид SEO", desc: "Работает с техническим и коммерческим SEO, выстраивает семантику и управляет ростом позиций.", photo: antonPhoto.url },
  ];
  const dev = [
    { name: "Елена-Лилиана", role: "Менеджер проектов", desc: "Координирует команду и следит за тем, чтобы проект двигался по плану и по срокам.", photo: elenaPhoto.url },
    { name: "Ярослав", role: "Lead Веб-разработчик", desc: "Обеспечивает скорость, безопасность, техническую устойчивость и готовность сайта к масштабированию.", photo: yaroslavPhoto.url },
  ];
  return (
    <Section id="Команда" tag="Команда" title="С вами работает команда, а не «один специалист»">
      <div className="space-y-14">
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
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {members.map((m, i) => (
          <Reveal key={m.name} delay={i * 80}>
            <article className="group bg-surface ring-1 ring-white/10 rounded-2xl overflow-hidden hover:ring-orange/40 transition-colors h-full flex flex-col">
              <div className="relative aspect-[3/4] overflow-hidden bg-navy-deep">
                <img src={m.photo} alt={m.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500" />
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

/* ============ FAQ ============ */
function FAQ() {
  const items = [
    { q: "Через какой срок появятся заявки из органики?", a: "Первые целевые заявки — на 2–3 месяце. Устойчивое плато — на 6–9 месяце в зависимости от региона и стартового состояния сайта." },
    { q: "Как вы фиксируете KPI в договоре?", a: "После экспертного разбора мы даём расчёт потенциала. На его основе прописываем плановые значения трафика и заявок с контрольными точками на 3, 6 и 12 месяцев." },
    { q: "Что делать с существующим сайтом?", a: "В 80% случаев работаем с существующим сайтом — перепроектируем структуру и наращиваем контент. Полный редизайн — только если это единственный способ достичь KPI." },
    { q: "Работаете ли с промышленной водоподготовкой?", a: "Да. У промышленной ниши другая семантика и более длинный цикл сделки — учитываем это в стратегии и KPI. Кейс NDA #02 — как раз промка." },
    { q: "Откуда взяты цифры в калькуляторе?", a: "Модель построена на данных 40+ реализованных проектов в нише водоочистки. Финальный расчёт под ваш регион и стартовые данные — на экспертном разборе." },
    { q: "Что если план по KPI не выполняется?", a: "В договоре прописан механизм компенсации: доработки за наш счёт и продление обязательств до достижения плановых значений." },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Section id="FAQ" tag="Часто задаваемые вопросы" title="Частые вопросы">
      <Reveal>
        <div className="ring-1 ring-white/10">
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="border-b border-white/5 last:border-b-0">
                <button onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 p-6 text-left hover:bg-surface transition-colors">
                  <div className="flex items-center gap-6 min-w-0 flex-1">
                    <span className="text-[10px] font-mono text-orange tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-base font-bold uppercase tracking-tight break-words">{it.q}</span>
                  </div>
                  <span className={`text-orange text-2xl leading-none transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>+</span>
                </button>
                <div className="overflow-hidden transition-[grid-template-rows] duration-500 ease-out grid"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}>
                  <div className="overflow-hidden">
                    <div className="px-6 pb-6 pl-[74px] text-sm text-offwhite/60 leading-relaxed">{it.a}</div>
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

/* ============ Final CTA ============ */
function FinalCTA() {
  const perks = [
    "Расчёт потенциала под ваш регион и нишу",
    "Прогноз количества заявок на 6–12 месяцев",
    "Рекомендации по структуре сайта и контенту",
    "Предварительная дорожная карта на 90 дней",
    "Ответы на ваши вопросы по проекту",
  ];
  return (
    <section id="cta" className="px-6 py-12 md:py-20 bg-navy">
      <div className="max-w-[1600px] mx-auto bg-surface ring-1 ring-orange/30 p-8 md:p-16 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
        <div className="absolute top-0 right-0 w-64 h-64 bg-orange/10 blur-3xl pointer-events-none" />
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <Reveal>
            <div className="flex items-center gap-2 mb-6">
              <span className="size-2 bg-orange animate-pulse" />
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-orange">Экспертный разбор · 45 мин · бесплатно</span>
            </div>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-[0.95] text-balance">
              Узнайте, какой потенциал роста есть у вашей <span className="text-orange">компании</span>
            </h2>
            <p className="text-sm text-offwhite/60 mt-6">
              Мы не продаём SEO по телефону. На встрече показываем расчёт потенциала для вашего региона и ниши, прогноз заявок и черновой план работ.
            </p>
            <div className="mt-8">
              <div className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 mb-4">На встрече вы получите</div>
              <ul className="space-y-3">
                {perks.map((p) => (
                  <li key={p} className="flex items-center gap-3 text-sm text-offwhite/85">
                    <span className="w-5 h-5 grid place-items-center bg-orange/15 ring-1 ring-orange/40 text-orange text-xs">✓</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <Bitrix24InlineForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ============ Articles ============ */
function Articles() {
  const trackRef = useRef<HTMLDivElement>(null);
  const articles = useMemo(
    () => BLOG_ARTICLES.filter((a) => a.category === "Водоочистка"),
    [],
  );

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
                Материалы для компаний водоочистки
              </h2>
            </div>
            <p className="text-sm text-offwhite/60 min-w-0">
              Практические гайды по SEO, контенту и конверсии: как привлекать заявки без роста бюджета на рекламу.
            </p>
          </div>
        </Reveal>

        <div className="flex items-center justify-end gap-3 mb-4">
          <Link
            to="/articles"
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
                  {a.category}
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

/* ============ Breadcrumb ============ */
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
          <Link to="/seo/water-treatment" className="text-offwhite/80 hover:text-orange transition-colors">Поисковая оптимизация (SEO) для компаний по водоочистке</Link>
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

/* ============ CTA section after Calculator — opens Bitrix24 popup form ============ */
function CalculatorLeadForm() {
  return (
    <div id="ЭкспертныйРазбор" className="mt-10 md:mt-14">
      <div className="max-w-[1600px] mx-auto bg-surface ring-1 ring-orange/30 rounded-2xl p-5 sm:p-8 md:p-12 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-orange/10 blur-3xl pointer-events-none" />
        <div className="relative grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-6 lg:gap-10 items-center">
          <Reveal>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-orange mb-4">// Что дальше</div>
              <h2 className="text-[1.35rem] sm:text-2xl md:text-3xl lg:text-4xl font-black uppercase tracking-tight sm:tracking-tighter leading-[1.15] text-balance">
                Мы рассчитали предварительный потенциал вашего проекта. Теперь давайте проверим эти показатели именно для вашей компании.
              </h2>
              <p className="mt-4 text-sm md:text-base text-offwhite/60">
                На экспертном разборе учтём региональный спрос, текущий сайт, конкурентов и историю кампаний.
              </p>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div className="relative">
              {/* Bitrix24 click-form loader: renders <script data-b24-form="click/238/whhdbh"> and injects loader_238.js */}
              <BitrixForm src="https://cdn-ru.bitrix24.ru/b2952919/crm/form/loader_238.js" data="click/238/whhdbh" />
              <button
                type="button"
                data-b24-form="click/238/whhdbh"
                data-skip-moving="true"
                className="w-full lg:w-auto inline-flex items-center justify-center gap-2 bg-orange hover:bg-orange/90 text-white font-semibold text-sm sm:text-base md:text-lg px-4 sm:px-6 md:px-8 py-3.5 sm:py-4 md:py-5 rounded-lg transition-all shadow-lg shadow-orange/20 hover:shadow-orange/40 hover:-translate-y-0.5 text-center leading-tight break-words"
              >
                <span>Записаться на экспертный разбор</span> <span aria-hidden>→</span>
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

/* ============ Page ============ */
export default function SeoWaterTreatmentPage() {
  

  useEffect(() => {
    window.scrollTo(0, 0);
    const pageTitle = "Поисковая оптимизация (SEO) для компаний по водоочистке: привлечение клиентов на услуги водоочистки";
    const pageDescr = "Хотите получать заявки на водоочистку от компаний и частников? Настроим SEO и приведём клиентов на ваш сайт. Кейсы и расчёт стоимости";
    const prevTitle = document.title;
    const prevDescr = (document.querySelector('meta[name="description"]') as HTMLMetaElement | null)?.content ?? "";

    const twitterTitleEl = document.querySelector('meta[name="twitter:title"]') as HTMLMetaElement | null;
    const ogTitleEl = document.querySelector('meta[property="og:title"]') as HTMLMetaElement | null;
    const descrEl = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
    const twitterDescrEl = document.querySelector('meta[name="twitter:description"]') as HTMLMetaElement | null;
    const ogDescrEl = document.querySelector('meta[property="og:description"]') as HTMLMetaElement | null;
    
    document.title = pageTitle;
    if (twitterTitleEl) twitterTitleEl.content = pageTitle;
    if (ogTitleEl) ogTitleEl.content = pageTitle;
    if (descrEl) descrEl.content = pageDescr;
    if (twitterDescrEl) twitterDescrEl.content = pageDescr;
    if (ogDescrEl) ogDescrEl.content = pageDescr;

    return () => { 
      document.title = prevTitle;
      if (twitterTitleEl) twitterTitleEl.content = prevTitle;
      if (ogTitleEl) ogTitleEl.content = prevTitle;
      if (descrEl) descrEl.content = prevDescr;
      if (twitterDescrEl) twitterDescrEl.content = prevDescr;
      if (ogDescrEl) ogDescrEl.content = prevDescr;
     };
  }, []);

  return (
    <div className="min-h-screen bg-navy text-offwhite overflow-x-hidden">
      <SiteHeader variant="subpage" />
      <Breadcrumbs />
      <Hero />
      <Manifesto />
      <SelfCheck />
      <ForWhom />
      <HowWeFix />
      <Calculator />
      <Cases />
      <Team />
      <FAQ />
      <FinalCTA />
      <Articles />
      <SiteFooter />
    </div>
  );
}
