import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useReveal, useCountUp } from "@/hooks/use-reveal";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import BitrixForm from "@/components/BitrixForm";
import { LAND_CASES } from "@/lib/landscapeCases";
import { BLOG_ARTICLES } from "@/lib/blogArticles";

const LAND_ARTICLE_SLUGS = [
  "15-oshibok-saytov-landshaftnyh-kompaniy",
  "kak-klient-vybiraet-kompaniyu-po-landshaftnomu-dizaynu",
  "kak-perestat-zaviset-ot-rekomendaciy-landshaft",
  "kak-rasschityvaem-potencial-kontekstnoy-reklamy",
  "kak-uvelichit-zayavki-na-kompleksnoe-blagoustroystvo",
  "kakie-stranicy-dolzhny-byt-na-sayte-landshaftnoy-kompanii",
  "kogda-kontekst-nachinaet-okupatsya-v-landshafte",
  "pochemu-kompanii-nedoocenivayut-ekspertniy-kontent",
  "pochemu-klienty-ishchut-ne-landshaftnyy-dizayn",
  "pochemu-sayt-landshaftnoy-kompanii-ne-prinosit-zayavki",
];

function Articles() {
  const trackRef = useRef<HTMLDivElement>(null);
  const articles = useMemo(
    () =>
      LAND_ARTICLE_SLUGS
        .map((slug) => BLOG_ARTICLES.find((a) => a.slug === slug))
        .filter((a): a is (typeof BLOG_ARTICLES)[number] => Boolean(a)),
    [],
  );

  const scroll = (dir: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".agro-article-card");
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
    <section id="Статьи" className="py-24 md:py-32 px-6 border-t border-white/5 bg-navy-deep/40">
      <div className="max-w-[1600px] mx-auto">
        <Reveal>
          <div className="mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-orange block mb-4">// Экспертиза</span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter leading-[0.95] max-w-[26ch] text-balance">
                Материалы для компаний по ландшафтному дизайну
              </h2>
            </div>
            <p className="text-sm text-offwhite/60 max-w-[36ch]">
              Практические материалы по контекстной рекламе, сайтам и привлечению заявок для компаний по ландшафтному дизайну.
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
              className="agro-article-card water-article-card flex-shrink-0"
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

const natalyaPhoto = { url: "/images/team/natalya.webp" };
const elenaPhoto = { url: "/images/team/elena.png" };
const yaroslavPhoto = { url: "/images/team/yaroslav.webp" };
const yuliyaPhoto = { url: "/images/team/yuliya.webp" };
const vladislavPhoto = { url: "/images/team/vladislav.jpg" };

// Popup form triggered by CTA buttons
const B24_CLICK_FORM = "click/244/uuq0a5";
const B24_CLICK_LOADER = "https://cdn-ru.bitrix24.ru/b2952919/crm/form/loader_244.js";
// Inline form embedded inside "Экспертный разбор"
const B24_INLINE_FORM = "inline/244/uuq0a5";
const B24_INLINE_LOADER = "https://cdn-ru.bitrix24.ru/b2952919/crm/form/loader_244.js";

function Bitrix24Button({ children, className }: { children: ReactNode; className: string }) {
  return (
    <>
      <BitrixForm src={B24_CLICK_LOADER} data={B24_CLICK_FORM} />
      <button type="button" data-b24-form={B24_CLICK_FORM} data-skip-moving="true" className={className}>
        {children}
      </button>
    </>
  );
}

function Bitrix24InlineForm() {
  return (
    <div className="w-full bg-navy/40 ring-1 ring-white/10 rounded-2xl p-2 md:p-3 h-auto">
      <BitrixForm src={B24_INLINE_LOADER} data={B24_INLINE_FORM} />
    </div>
  );
}

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const { ref, shown } = useReveal();
  return (
    <div ref={ref} className={`reveal ${shown ? "reveal-in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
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
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-offwhite/40">— СПРОС</span>
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-orange">· ПОИСК</span>
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-offwhite/40">· РСЯ</span>
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-offwhite/40">· РЕТАРГЕТИНГ</span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <Reveal delay={80}>
              <h1 className="text-[2rem] sm:text-[2.25rem] md:text-5xl lg:text-6xl font-bold uppercase leading-[1.05] tracking-tight text-balance">
              Контекстная реклама для студий{" "}
                <span className="text-orange">ландшафтного дизайна</span> <br/>
                Приводим заказчиков, которые ищут не просто газон, а комплексное
              благоустройство и «вторую жизнь» участка.
              </h1>
            </Reveal>
            <Reveal delay={180}>
              <p className="mt-5 md:mt-8 text-sm md:text-base lg:text-lg text-offwhite/60 leading-relaxed max-w-[62ch]">
                До запуска рекламной кампании мы анализируем структуру спроса, определяем наиболее прибыльные направления,
                рассчитываем потенциальный объём обращений и показываем, как распределить бюджет между Поиском, РСЯ и ретаргетингом.
              </p>
              <p className="mt-4 text-sm md:text-base lg:text-lg text-offwhite/60 leading-relaxed max-w-[62ch]">
                Каждый проект начинается с прогноза, понятных KPI и дорожной карты развития рекламной системы.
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
    { l: "Потенциал коммерческого спроса", v: 18400, unit: "запросов / мес", spark: [2, 3, 5, 7, 10, 13, 16, 18], color: "#FF6B1A" },
    { l: "Потенциал заявок", v: 320, unit: "обращений / мес", spark: [1, 2, 3, 5, 7, 9, 12, 15], color: "#FF6B1A" },
    { l: "Доля Поиска", v: 55, unit: "% рекламного бюджета", spark: [3, 4, 5, 6, 7, 7, 8, 8], color: "rgba(245,247,250,0.4)" },
    { l: "Доля РСЯ", v: 30, unit: "% рекламного бюджета", spark: [2, 3, 3, 4, 5, 5, 6, 6], color: "rgba(245,247,250,0.4)" },
    { l: "Доля ретаргетинга", v: 15, unit: "% рекламного бюджета", spark: [1, 2, 2, 3, 3, 3, 4, 4], color: "rgba(245,247,250,0.4)" },
    { l: "KPI проекта", v: 12, unit: "× к текущим заявкам", spark: [1, 2, 3, 5, 7, 9, 11, 12], color: "#FF6B1A", accent: true },
  ];
  return (
    <div className="bg-surface ring-1 ring-white/10 rounded-md p-4 md:p-5 shadow-2xl shadow-black/40">
      <div className="flex items-center justify-between mb-4 md:mb-5">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 bg-orange rounded-full animate-pulse" />
          <span className="text-[10px] font-mono uppercase tracking-widest text-offwhite/50">
            Проект · Ландшафтный дизайн
          </span>
        </div>
        <span className="text-[10px] font-mono uppercase tracking-widest text-offwhite/30">LIVE</span>
      </div>
      <div className="divide-y divide-white/5">
        {rows.map((r, i) => (<HeroRow key={r.l} {...r} delay={i * 120} />))}
      </div>
      <div className="mt-4 md:mt-5 pt-4 md:pt-5 border-t border-white/5 flex items-center justify-between text-[10px] font-mono uppercase tracking-widest">
        <span className="text-offwhite/40">Модель на реальных отраслевых проектах</span>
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
  const pts = spark.map((sv, i) => `${(i / (spark.length - 1)) * w},${h - ((sv - min) / (max - min || 1)) * (h - 2) - 1}`).join(" ");
  return (
    <div ref={ref} className="py-3 grid grid-cols-12 items-center gap-3">
      <div className="col-span-5">
        <div className="text-[11px] uppercase tracking-wide text-offwhite/60">{l}</div>
        <div className="text-[9px] font-mono uppercase tracking-widest text-offwhite/30 mt-0.5">{unit}</div>
      </div>
      <div className="col-span-4">
        <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="w-full h-6">
          <polyline fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
            points={pts}
            style={{ strokeDasharray: 200, strokeDashoffset: shown ? 0 : 200, transition: `stroke-dashoffset 1200ms ${delay}ms cubic-bezier(0.16,1,0.3,1)` }} />
        </svg>
      </div>
      <div className={`col-span-3 text-right tabular-nums font-mono ${accent ? "text-orange" : "text-offwhite"} text-sm md:text-base`}>
        {Math.round(val).toLocaleString("ru-RU")}
      </div>
    </div>
  );
}

/* ============ Section shell ============ */
function Section({ id, tag, title, children }: { id: string; tag: string; title: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="py-24 md:py-36 px-6 bg-navy">
      <div className="max-w-[1600px] mx-auto">
        <Reveal>
          <div className="mb-14 md:mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 text-[11px] md:text-xs font-mono uppercase tracking-[0.25em] text-orange mb-6">
                <span className="w-4 h-px bg-orange" aria-hidden="true" />
                {tag}
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter leading-[0.95] max-w-[32ch] text-balance">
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

/* ============ For whom ============ */
function ForWhom() {
  const items = [
    { code: "01", title: "Ландшафтные мастерские", desc: "Комплексное благоустройство участков под ключ." },
    { code: "02", title: "Компании по озеленению", desc: "Создают зелёные зоны для частных и коммерческих объектов." },
    { code: "03", title: "Подрядчики по автополиву", desc: "Проектируют и монтируют системы автоматического полива." },
    { code: "04", title: "Компании по благоустройству", desc: "Выполняют мощение, устройство газонов, освещение и дренаж." },
    { code: "05", title: "Студии ландшафтного проектирования", desc: "Разрабатывают проекты благоустройства и сопровождают их реализацию." },
    { code: "06", title: "Комплексные подрядчики", desc: "Берут на себя весь цикл работ — от проекта до сезонного обслуживания." },
  ];
  return (
    <Section id="Сегменты" tag="Для кого" title="Этот продукт разработан для компаний в сфере ландшафтного дизайна и благоустройства">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 ring-1 ring-white/5">
        {items.map((it, i) => (
          <Reveal key={it.code} delay={(i % 3) * 80}>
            <div className="bg-navy p-6 md:p-8 h-full group hover:bg-surface transition-all duration-300 relative">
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
    </Section>
  );
}

/* ============ Losing demand ============ */
function LosingDemand() {
  return (
    <Section id="Проблема" tag="Почему это происходит" title="Большинство компаний по ландшафтному дизайну инвестируют в рекламу, но продолжают терять потенциальных клиентов">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Reveal className="lg:col-span-6">
          <div className="bg-surface ring-1 ring-white/10 p-8 h-full">
            <p className="text-base md:text-lg text-offwhite/75 leading-relaxed">
              На рынке высокий спрос на благоустройство, озеленение, автополив и ландшафтное проектирование.
            </p>
            <p className="mt-4 text-base md:text-lg text-offwhite/75 leading-relaxed">
              Однако многие компании запускают одну рекламную кампанию сразу на все услуги, ведут трафик на главную страницу
              сайта и оценивают результат только по количеству кликов.
            </p>
            <p className="mt-4 text-base md:text-lg text-offwhite/75 leading-relaxed">
              В итоге рекламный бюджет расходуется, но значительная часть потенциальных клиентов уходит к конкурентам
              ещё до обращения. Проблема чаще всего не в спросе, а в отсутствии отраслевой стратегии.
            </p>
            <ul className="mt-8 space-y-3">
              {["Сезонный рост конкуренции", "Неэффективное распределение бюджета", "Потерянные обращения"].map((t) => (
                <li key={t} className="flex items-center gap-3 text-sm text-offwhite/80">
                  <span className="w-2 h-2 bg-destructive rounded-full" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal className="lg:col-span-6" delay={120}>
          <div className="bg-surface ring-1 ring-white/10 p-8 h-full">
            <div className="flex items-center justify-between mb-6">
              <span className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40">Динамика · сезон</span>
              <span className="text-[10px] font-mono uppercase tracking-widest text-orange">LIVE</span>
            </div>
            <DivergenceChart />
            <div className="mt-6 grid grid-cols-2 gap-4 text-xs">
              <div className="flex items-center gap-2 text-offwhite/70"><span className="w-3 h-0.5 bg-destructive" /> Рост рекламного бюджета</div>
              <div className="flex items-center gap-2 text-offwhite/70"><span className="w-3 h-0.5 bg-offwhite/40" /> Количество заявок</div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

function DivergenceChart() {
  const w = 100, h = 42;
  const ads = [4, 7, 11, 16, 21, 26, 30, 34, 37, 39, 41, 42];
  const leads = [14, 14, 14, 13, 13, 13, 12, 12, 12, 11, 11, 11];
  const line = (arr: number[], max: number) => arr.map((v, i) => `${(i / (arr.length - 1)) * w},${h - (v / max) * (h - 2) - 1}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="w-full h-40">
      {[0.25, 0.5, 0.75].map((f) => (<line key={f} x1={0} x2={w} y1={h * f} y2={h * f} stroke="rgba(255,255,255,0.05)" strokeWidth={0.3} />))}
      <polyline fill="none" stroke="rgba(245,247,250,0.5)" strokeWidth="0.8" points={line(leads, 42)} strokeLinecap="round" />
      <polyline fill="none" stroke="#EF4444" strokeWidth="1.1" points={line(ads, 42)} strokeLinecap="round" />
    </svg>
  );
}

/* ============ Recognize yourself ============ */
function Recognize() {
  const items = [
    "Большая часть заявок приходит только весной и летом.",
    "Все услуги рекламируются одинаково, независимо от спроса.",
    "Поиск приводит дорогие заявки, а РСЯ практически не используется.",
    "Реклама ведёт пользователей на главную страницу сайта.",
    "Стоимость заявки постоянно растёт, но количество обращений не увеличивается.",
    "После первого посещения сайта пользователи исчезают, потому что не настроен ретаргетинг.",
  ];
  return (
    <Section id="Узнали" tag="Узнали себя?" title="Если вы узнали хотя бы 2–3 пункта — потенциал роста вашей рекламы уже есть">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((t, i) => (
            <Reveal key={t} delay={(i % 2) * 80}>
              <div className="bg-surface ring-1 ring-white/10 p-6 h-full flex gap-4">
                <span className="w-3 h-3 mt-1 bg-destructive rounded-full shrink-0 shadow-[0_0_12px_rgba(239,68,68,0.6)]" />
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-destructive mb-2">Симптом · {String(i + 1).padStart(2, "0")}</div>
                  <p className="text-sm text-offwhite/85 leading-relaxed">{t}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="lg:col-span-4" delay={120}>
          <div className="bg-surface ring-1 ring-orange/30 p-8 h-full flex flex-col justify-between">
            <div className="text-[10px] font-mono uppercase tracking-widest text-orange mb-4">// Инсайт</div>
            <p className="text-base md:text-lg text-offwhite/85 leading-relaxed">
              Большинство компаний сталкиваются сразу с несколькими из этих проблем. Именно поэтому рост количества заявок
              начинается не с увеличения бюджета, а с правильной структуры рекламной системы.
            </p>
            <div className="mt-8 text-[10px] font-mono uppercase tracking-widest text-offwhite/40">
              6 из 6 · универсальная картина ниши
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/* ============ Why it happens ============ */
function WhyItHappens() {
  const typical = ["Одно объявление", "Главная страница", "Все услуги", "Пользователь ищет нужную информацию", "Уходит"];
  const client = ["Запрос", "Специализированное объявление", "Посадочная по услуге", "Кейс", "Заявка"];
  return (
    <Section id="Почему" tag="Почему это происходит" title="Клиенты ищут не «ландшафтный дизайн». Они ищут решение своей конкретной задачи">
      <Reveal>
        <div className="max-w-4xl">
          <p className="text-base md:text-lg text-offwhite/75 leading-relaxed">
            Пользователь редко вводит общий запрос «ландшафтный дизайн». Гораздо чаще он уже знает, что ему необходимо:
            устройство газона, монтаж автополива, благоустройство участка, проектирование сада, дренаж, мощение дорожек.
          </p>
          <p className="mt-4 text-base md:text-lg text-offwhite/75 leading-relaxed">
            Если все эти запросы ведут на одну страницу и получают одинаковые рекламные объявления, вероятность обращения
            резко снижается. Эффективная рекламная система строится вокруг намерения пользователя, а не вокруг перечня услуг компании.
          </p>
        </div>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-6 items-stretch">
        <Reveal>
          <div className="bg-surface ring-1 ring-white/10 p-8 h-full">
            <div className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 mb-6">Как выглядит типичная реклама</div>
            <div className="space-y-3">
              {typical.map((t, i) => (
                <div key={t}>
                  <div className="bg-navy ring-1 ring-white/10 px-4 py-3 text-sm">{t}</div>
                  {i < typical.length - 1 && <div className="text-center text-offwhite/30 my-1">↓</div>}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={120} className="hidden md:flex items-center">
          <div className="bg-orange/10 ring-1 ring-orange/40 px-4 py-6 text-orange text-[10px] font-mono uppercase tracking-widest text-center w-max">
            Одинаковая реклама ≠<br />одинаковые потребности<br />клиентов
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div className="bg-surface ring-1 ring-orange/30 p-8 h-full">
            <div className="text-[10px] font-mono uppercase tracking-widest text-orange mb-6">Как принимает решение клиент</div>
            <div className="space-y-3">
              {client.map((t, i) => (
                <div key={t}>
                  <div className="bg-navy ring-1 ring-orange/30 px-4 py-3 text-sm">{t}</div>
                  {i < client.length - 1 && <div className="text-center text-orange/60 my-1">↓</div>}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/* ============ Market research ============ */
function MarketResearch() {
  const findings = [
    "Основной спрос распределён между направлениями: благоустройство, озеленение, автополив, газоны, дренаж и проектирование.",
    "Рынок имеет ярко выраженную сезонность, поэтому подготовку рекламной системы необходимо начинать заранее.",
    "Пользователи принимают решение не сразу — перед обращением они изучают кейсы, портфолио и отзывы.",
    "Для визуальных услуг РСЯ и ретаргетинг часто работают эффективнее широких поисковых кампаний.",
    "Разные услуги требуют отдельных рекламных сценариев и специализированных посадочных страниц.",
    "Успех рекламной кампании зависит не только от объявлений, но и от того, насколько страница соответствует запросу пользователя.",
  ];
  const cards = [
    "Карта коммерческого спроса",
    "Сезонность",
    "Приоритетные услуги",
    "Поиск / РСЯ / ретаргетинг",
    "Цикл принятия решения",
    "Основные точки потери заявок",
  ];
  return (
    <Section id="Исследование" tag="Что мы уже выяснили" title="До запуска рекламы мы уже изучили рынок ландшафтного дизайна">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Reveal className="lg:col-span-6">
          <div className="bg-surface ring-1 ring-white/10 p-8 h-full">
            <div className="text-[10px] font-mono uppercase tracking-widest text-orange mb-6">// Инсайты рынка</div>
            <ul className="space-y-4">
              {findings.map((f, i) => (
                <li key={i} className="flex gap-4">
                  <span className="text-[10px] font-mono text-orange tabular-nums mt-1">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-sm md:text-base text-offwhite/80 leading-relaxed">{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal className="lg:col-span-6" delay={120}>
          <div className="bg-surface ring-1 ring-white/10 p-8 h-full">
            <div className="flex items-center justify-between mb-6">
              <span className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40">Аналитическая панель</span>
              <span className="text-[10px] font-mono uppercase tracking-widest text-orange">RESEARCH</span>
            </div>
            <div className="grid grid-cols-2 gap-px bg-white/5 ring-1 ring-white/5">
              {cards.map((c, i) => (
                <div key={c} className="bg-navy p-5">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 mb-3">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="text-sm font-bold uppercase tracking-tight text-offwhite/90">{c}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/* ============ Pre-project forecast ============ */
function PreProjectForecast() {
  const cards = [
    { t: "Потенциал коммерческого спроса", d: "Определяем объём целевых запросов по каждой услуге." },
    { t: "Приоритетные рекламные направления", d: "Показываем, какие услуги стоит продвигать в первую очередь." },
    { t: "План распределения бюджета", d: "Формируем предварительный баланс между Поиском, РСЯ и ретаргетингом." },
    { t: "План проекта и KPI", d: "Составляем дорожную карту с понятными этапами и измеримыми показателями." },
  ];
  return (
    <Section id="Прогноз" tag="Перед запуском проекта" title="Перед запуском рекламной кампании мы рассчитываем потенциал именно вашей компании">
      <Reveal>
        <p className="max-w-4xl text-base md:text-lg text-offwhite/75 leading-relaxed mb-10">
          Каждый проект начинается с экспертной диагностики. Мы изучаем ваш сайт, перечень услуг, регион продвижения,
          конкурентов и коммерческий спрос, чтобы определить, какие направления принесут наибольшее количество заявок.
          Мы не обещаем фиксированное количество заявок — мы показываем, за счёт каких действий можно получить прогнозируемый результат.
        </p>
      </Reveal>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          {cards.map((c, i) => (
            <Reveal key={c.t} delay={i * 80}>
              <div className="bg-surface ring-1 ring-white/10 p-8 h-full hover:ring-orange/40 transition-colors">
                <div className="text-[10px] font-mono uppercase tracking-widest text-orange mb-3">{String(i + 1).padStart(2, "0")}</div>
                <h3 className="text-base md:text-lg font-bold uppercase tracking-tight mb-3">{c.t}</h3>
                <p className="text-sm text-offwhite/70 leading-relaxed">{c.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="lg:col-span-4" delay={120}>
          <div className="bg-surface ring-1 ring-white/10 p-8 h-full flex flex-col">
            <div className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 mb-4">Аналитическая панель</div>
            <MiniForecast />
            <div className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-offwhite/50">Планируемый CPL</span>
                <span className="text-orange font-mono">от 950 ₽</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-offwhite/50">Приоритетные услуги</span>
                <span className="font-mono">4–6</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-offwhite/50">Статус анализа</span>
                <span className="text-orange font-mono">готов</span>
              </div>
              <div className="flex justify-between">
                <span className="text-offwhite/50">KPI проекта</span>
                <span className="text-orange font-mono">×12 к заявкам</span>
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
  const data = [4, 7, 11, 16, 22, 28, 34, 40, 46, 51, 55, 58];
  const max = Math.max(...data);
  const points = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - (v / max) * (h - 4) - 2}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="w-full h-24">
      <defs>
        <linearGradient id="mfgLand" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#FF6B1A" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#FF6B1A" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon fill="url(#mfgLand)" points={`0,${h} ${points} ${w},${h}`} />
      <polyline fill="none" stroke="#FF6B1A" strokeWidth="0.8" points={points} />
    </svg>
  );
}

/* ============ Calculator ============ */
const LD_REGIONS: { id: string; title: string }[] = [
  { id: "1", title: "Москва и область" },
  { id: "10174", title: "Санкт-Петербург и область" },
  { id: "11316", title: "Новосибирская область" },
  { id: "11162", title: "Свердловская область" },
  { id: "11119", title: "Республика Татарстан" },
  { id: "11079", title: "Нижегородская область" },
  { id: "11309", title: "Красноярский край" },
  { id: "11225", title: "Челябинская область" },
  { id: "11131", title: "Самарская область" },
  { id: "11111", title: "Республика Башкортостан" },
  { id: "11029", title: "Ростовская область" },
  { id: "10995", title: "Краснодарский край" },
  { id: "11318", title: "Омская область" },
  { id: "10672", title: "Воронежская область" },
  { id: "11108", title: "Пермский край" },
  { id: "10950", title: "Волгоградская область" },
];

const LANDSCAPE_API_URL =
  (import.meta.env.VITE_LANDSCAPE_API_URL as string | undefined) ??
  "https://biyxhmlzgtxplutjjqlh.supabase.co/functions/v1/landscape-forecast";

const LANDSCAPE_API_KEY =
  (import.meta.env.VITE_LANDSCAPE_API_KEY as string | undefined) ??
  "sb_publishable_FB0Zp8uHYxvGeEPIa9AFpw_SZ5OdEMV";

const DEFAULT_SALES_CONVERSION = 13;

function normalizeSite(value: string): string | null {
  const raw = value.trim();
  if (!raw) return null;
  const withProto = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    const url = new URL(withProto);
    if (!url.hostname || !url.hostname.includes(".")) return null;
    return raw;
  } catch {
    return null;
  }
}

function formatThousands(digits: string): string {
  return digits ? Number(digits).toLocaleString("ru-RU") : "";
}

type LandscapeForecastResponse = {
  success?: boolean;
  input?: { salesConversionInput?: number | null; averageCheck?: number };
  metrics?: {
    clicks: number;
    leadsRaw?: number;
    leadsMin: number;
    leadsMax: number;
    contractsMin: number;
    contractsMax: number;
    revenueMin: number;
    revenueMax: number;
    budget: number;
  };
  config?: { ctr: number; cpc: number; conversionRate: number; salesConversion: number };
  error?: { code?: string; message?: string };
};

const LANDSCAPE_ERROR_MESSAGES: Record<string, string> = {
  invalid_regions: "Выберите хотя бы один регион.",
  invalid_average_check: "Укажите корректный средний чек.",
  invalid_site: "Укажите корректный адрес сайта.",
  invalid_conversion: "Укажите конверсию от 0 до 100%.",
  unauthorized: "Ошибка авторизации сервиса. Мы уже разбираемся.",
  rate_limit: "Сервис временно ограничивает запросы. Попробуйте через минуту.",
  internal_error: "Внутренняя ошибка сервиса. Попробуйте ещё раз.",
  invalid_response: "Сервис вернул неполный результат. Попробуйте ещё раз.",
};

const fmtInt = (n: number) => Math.round(n).toLocaleString("ru-RU");
const fmtMoney = (n: number) => `${Math.round(n).toLocaleString("ru-RU")} ₽`;
const fmtPct = (frac: number) => `${(frac * 100).toFixed(2).replace(".", ",")}%`;
const fmtPctPlain = (frac: number) => `${String(Math.round(frac * 1000) / 10).replace(".", ",")}%`;
const fmtCpc = (n: number) => `${n.toFixed(2).replace(".", ",")} ₽`;

type LandscapeMetrics = NonNullable<LandscapeForecastResponse["metrics"]>;

const pluralContracts = (n: number) => {
  const mod100 = n % 100;
  const mod10 = n % 10;
  if (mod10 === 1 && mod100 !== 11) return "нового договора";
  if (mod10 >= 2 && mod10 <= 4 && !(mod100 >= 12 && mod100 <= 14)) return "новых договора";
  return "новых договоров";
};

const leadsDisplay = (m: LandscapeMetrics) => {
  const raw = typeof m.leadsRaw === "number" && Number.isFinite(m.leadsRaw) ? m.leadsRaw : m.leadsMin;
  if (raw < 1) return "до 1";
  if (m.leadsMin === m.leadsMax) return `около ${fmtInt(m.leadsMin)}`;
  return `${fmtInt(m.leadsMin)}–${fmtInt(m.leadsMax)}`;
};

const contractsDisplay = (m: LandscapeMetrics) => {
  if (m.contractsMin < 1) {
    const x = Math.max(1, Math.round(m.contractsMax));
    return `до ${fmtInt(x)} ${pluralContracts(x)} в месяц`;
  }
  return `${fmtInt(m.contractsMin)}–${fmtInt(m.contractsMax)} в месяц`;
};

const revenueDisplay = (m: LandscapeMetrics, averageCheck?: number) => {
  const check = averageCheck && Number.isFinite(averageCheck) ? averageCheck : 0;
  if (m.contractsMin < 1) {
    return { value: `до ${fmtMoney(check)}`, notes: ["в месяц", "При заключении до 1 прогнозного договора"] };
  }
  const min = Math.round(m.contractsMin) * check;
  const max = Math.round(m.contractsMax) * check;
  if (min === max) return { value: `около ${fmtMoney(min)}`, notes: ["в месяц"] };
  return { value: `от ${fmtMoney(min)} до ${fmtMoney(max)}`, notes: ["в месяц"] };
};


const isValidLandscapeResponse = (value: LandscapeForecastResponse | null): value is LandscapeForecastResponse & {
  success: true;
  metrics: NonNullable<LandscapeForecastResponse["metrics"]>;
  config: NonNullable<LandscapeForecastResponse["config"]>;
} => {
  if (value?.success !== true || !value.metrics || !value.config) return false;
  return [...Object.values(value.metrics), ...Object.values(value.config)].every(
    (metric) => typeof metric === "number" && Number.isFinite(metric),
  );
};

function Calculator() {
  const [regions, setRegions] = useState<string[]>([]);
  const [regOpen, setRegOpen] = useState(false);
  const regRef = useRef<HTMLDivElement | null>(null);
  const [checkDigits, setCheckDigits] = useState("");
  const [conversion, setConversion] = useState("");
  const [site, setSite] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [data, setData] = useState<LandscapeForecastResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const lastClickRef = useRef(0);

  useEffect(() => {
    if (!regOpen) return;
    const onDown = (e: MouseEvent) => {
      if (regRef.current && !regRef.current.contains(e.target as Node)) setRegOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setRegOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [regOpen]);

  const averageCheck = Number(checkDigits || 0);
  const normalizedSite = normalizeSite(site);
  const conversionValue = conversion.trim() === "" ? undefined : Number(conversion);
  const formValid =
    regions.length > 0 &&
    averageCheck > 0 &&
    normalizedSite !== null &&
    (conversionValue === undefined ||
      (!Number.isNaN(conversionValue) && conversionValue >= 0 && conversionValue <= 100));

  const calculated = status === "success" && data?.success === true;
  const m = calculated ? data?.metrics : undefined;
  const cfg = calculated ? data?.config : undefined;
  const userConv = calculated ? (data?.input?.salesConversionInput ?? null) : null;

  async function handleCalculate() {
    const now = Date.now();
    if (now - lastClickRef.current < 400) return;
    lastClickRef.current = now;
    if (!formValid) return;
    setStatus("loading");
    setData(null);
    setErrorMsg(null);
    const body: Record<string, unknown> = {
      regions: LD_REGIONS.filter((r) => regions.includes(r.id)).map((r) => ({ id: r.id, title: r.title })),
      averageCheck,
      site: normalizedSite,
      calculator: "Ландшафтный дизайн",
    };
    if (conversionValue !== undefined) body.salesConversionInput = conversionValue;
    try {
      const res = await fetch(LANDSCAPE_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${LANDSCAPE_API_KEY}`,
        },
        body: JSON.stringify(body),
      });
      let json: LandscapeForecastResponse | null = null;
      try {
        json = (await res.json()) as LandscapeForecastResponse;
      } catch {
        json = null;
      }
      if (!res.ok || !json) {
        const code = res.status === 401 ? "unauthorized" : res.status === 429 ? "rate_limit" : res.status >= 500 ? "internal_error" : undefined;
        setErrorMsg((code && LANDSCAPE_ERROR_MESSAGES[code]) ?? "Не удалось выполнить расчёт. Попробуйте ещё раз.");
        setStatus("error");
        return;
      }
      if (json.success !== true) {
        const code = json.error?.code;
        setErrorMsg(LANDSCAPE_ERROR_MESSAGES[code ?? ""] ?? json.error?.message ?? "Не удалось выполнить расчёт. Попробуйте ещё раз.");
        setStatus("error");
        return;
      }
      if (!isValidLandscapeResponse(json)) {
        setErrorMsg(LANDSCAPE_ERROR_MESSAGES.invalid_response);
        setStatus("error");
        return;
      }
      setData(json);
      setStatus("success");
    } catch {
      setErrorMsg("Не удалось связаться с сервером. Проверьте соединение.");
      setStatus("error");
    }
  }

  const allSelected = regions.length === LD_REGIONS.length;
  const triggerText =
    regions.length === 0
      ? "Выберите регионы"
      : allSelected
        ? "Все регионы"
        : regions.length === 1
          ? (LD_REGIONS.find((r) => r.id === regions[0])?.title ?? "1 регион")
          : `${LD_REGIONS.find((r) => r.id === regions[0])?.title ?? ""} +${regions.length - 1}`;

  return (
    <Section id="calc-section" tag="Калькулятор потенциала" title="Рассчитайте потенциал рекламной кампании для вашей компании">
      <Reveal>
        <p className="max-w-3xl text-sm md:text-base text-offwhite/60 mb-10 leading-relaxed">
          Ответьте на несколько вопросов, и мы подготовим предварительную оценку рекламного потенциала вашего бизнеса.
          Расчёт покажет, какие направления обладают наибольшим коммерческим спросом, где находятся основные точки роста
          и какие рекламные сценарии могут дать лучший результат.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <Reveal className="lg:col-span-4">
          <div className="bg-surface ring-1 ring-white/10 p-8 space-y-6 h-full">
            <div className="relative" ref={regRef}>
              <label className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 block mb-3">Регион продвижения</label>
              <button
                type="button"
                onClick={() => setRegOpen((v) => !v)}
                aria-haspopup="listbox"
                aria-expanded={regOpen}
                className={`w-full flex items-center justify-between gap-3 bg-navy ring-1 ring-white/10 px-4 py-3 text-sm text-left focus:ring-orange outline-none transition-colors ${regOpen ? "ring-orange" : ""}`}
              >
                <span className={`truncate ${regions.length === 0 ? "text-offwhite/40" : "text-offwhite"}`}>{triggerText}</span>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className={`shrink-0 transition-transform ${regOpen ? "rotate-180" : ""}`} aria-hidden="true">
                  <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              {regOpen && (
                <div role="listbox" aria-multiselectable="true" className="absolute z-20 mt-2 w-full max-h-72 overflow-auto bg-navy ring-1 ring-white/10 shadow-xl">
                  <button
                    type="button"
                    role="option"
                    aria-selected={allSelected}
                    onClick={() => setRegions(allSelected ? [] : LD_REGIONS.map((r) => r.id))}
                    className={`w-full flex items-center gap-3 py-2.5 px-3 text-xs text-left border-b border-white/10 transition-colors hover:bg-white/5 ${allSelected ? "text-orange" : "text-offwhite"}`}
                  >
                    <span className={`inline-flex items-center justify-center w-[14px] h-[14px] ring-1 ${allSelected ? "bg-orange ring-orange text-navy" : "ring-white/30 text-transparent"}`}>
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                        <path d="M2 5.2L4 7.2L8 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span className="font-medium uppercase tracking-wider">Все</span>
                  </button>
                  {LD_REGIONS.map((r) => {
                    const active = regions.includes(r.id);
                    return (
                      <button
                        key={r.id}
                        type="button"
                        role="option"
                        aria-selected={active}
                        onClick={() =>
                          setRegions((prev) => (prev.includes(r.id) ? prev.filter((x) => x !== r.id) : [...prev, r.id]))
                        }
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
              <p className="mt-2 text-[11px] text-offwhite/40 leading-snug">Можно выбрать несколько регионов — показы суммируются.</p>
            </div>

            <div>
              <label className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 block mb-3">Направление</label>
              <div className="w-full bg-navy ring-1 ring-white/10 px-4 py-3 text-sm text-offwhite">Ландшафтный дизайн</div>
            </div>

            <div>
              <label className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 block mb-3">Средний чек договора, ₽</label>
              <input
                type="text"
                inputMode="numeric"
                value={formatThousands(checkDigits)}
                onChange={(e) => setCheckDigits(e.target.value.replace(/\D/g, "").slice(0, 12))}
                placeholder="Например: 500000"
                className="w-full bg-navy ring-1 ring-white/10 px-4 py-3 text-sm focus:ring-orange outline-none placeholder:text-offwhite/30"
              />
              <p className="mt-2 text-[11px] text-offwhite/40 leading-snug">
                Укажите среднюю стоимость одного заключённого договора. Допускается только положительное число.
              </p>
            </div>

            <div>
              <label className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 block mb-3">Конверсия из лида в договор, %</label>
              <input
                type="number"
                min={0}
                max={100}
                value={conversion}
                onChange={(e) => setConversion(e.target.value)}
                placeholder="13"
                className="w-full bg-navy ring-1 ring-white/10 px-4 py-3 text-sm focus:ring-orange outline-none placeholder:text-offwhite/30"
              />
              <p className="mt-2 text-[11px] text-offwhite/40 leading-snug">
                Если не знаете показатель — оставьте поле пустым. Мы используем среднее значение по рынку — 13%.
              </p>
            </div>

            <div>
              <label className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 block mb-3">Ваш сайт</label>
              <input
                type="text"
                value={site}
                onChange={(e) => setSite(e.target.value)}
                placeholder="Например: site.ru"
                className="w-full bg-navy ring-1 ring-white/10 px-4 py-3 text-sm focus:ring-orange outline-none placeholder:text-offwhite/30"
              />
              <p className="mt-2 text-[11px] text-offwhite/40 leading-snug">Допустимо: site.ru, www.site.ru, https://site.ru, http://site.ru</p>
            </div>

            <button
              type="button"
              onClick={handleCalculate}
              disabled={!formValid || status === "loading"}
              className="w-full bg-orange text-navy font-medium tracking-tight py-4 px-6 hover:bg-orange/90 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === "loading" ? "Расчёт..." : "Рассчитать потенциал"}
            </button>
            {status === "error" && errorMsg && (
              <div className="text-xs text-orange bg-orange/10 ring-1 ring-orange/30 px-3 py-2">{errorMsg}</div>
            )}
            <div className="pt-6 border-t border-white/10 text-[10px] font-mono uppercase tracking-widest text-orange">
              → Модель на реальных отраслевых проектах
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-px bg-white/10 ring-1 ring-white/10">
            <CalcResult
              label="Количество переходов на сайт"
              valueDisplay={m ? fmtInt(m.clicks) : undefined}
              unit="в месяц"
              notes={cfg ? [`Средний CTR — ${fmtPct(cfg.ctr)}`] : undefined}
              placeholder={!calculated}
            />
            <CalcResult
              label="Целевые заявки"
              valueDisplay={m ? leadsDisplay(m) : undefined}
              unit="в месяц"
              notes={cfg ? [`Конверсия сайта — ${fmtPct(cfg.conversionRate)}`] : undefined}
              placeholder={!calculated}
            />
            <CalcResult
              label="Новые договоры"
              valueDisplay={m ? contractsDisplay(m) : undefined}
              notes={
                cfg
                  ? [
                      userConv != null
                        ? `Использована ваша конверсия отдела продаж — ${Math.round(userConv)}%`
                        : `Средняя конверсия отдела продаж — ${fmtPctPlain(cfg.salesConversion)}`,
                    ]
                  : undefined
              }
              placeholder={!calculated}
            />
            <CalcResult
              label="Рекомендуемый рекламный бюджет"
              valueDisplay={m ? `≈ ${fmtMoney(m.budget)}` : undefined}
              notes={
                cfg
                  ? [
                      `в месяц без НДС · Средняя стоимость клика — ${fmtCpc(cfg.cpc)}`,
                      "Указан только бюджет рекламной кампании без НДС и без стоимости услуг агентства.",
                    ]
                  : undefined
              }
              placeholder={!calculated}
            />
            <div className="md:col-span-2 xl:col-span-2 h-full">
              <CalcResult
                label="Потенциальная выручка"
                valueDisplay={m ? revenueDisplay(m, data?.input?.averageCheck ?? averageCheck).value : undefined}
                notes={m ? [revenueDisplay(m, data?.input?.averageCheck ?? averageCheck).note] : ["в месяц"]}
                accent
                placeholder={!calculated}
              />
            </div>
          </div>
          {calculated ? (
            <div className="bg-surface ring-1 ring-white/10 p-6 text-[11px] md:text-xs text-offwhite/50 leading-relaxed">
              Расчёт является предварительным прогнозом и не гарантирует фактическое количество кликов, заявок, договоров
              или выручки. Итоговые показатели зависят от конкуренции, сезонности, качества сайта, рекламных предложений
              и работы отдела продаж.
            </div>
          ) : (
            <div className="bg-surface ring-1 ring-white/10 p-6 text-sm text-offwhite/60">
              Заполните поля слева и нажмите «Рассчитать потенциал» — покажем оценку рекламного потенциала вашей компании.
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}

function CalcResult({
  label,
  valueDisplay,
  unit,
  notes,
  accent,
  placeholder,
}: {
  label: string;
  valueDisplay?: string;
  unit?: string;
  notes?: string[];
  accent?: boolean;
  placeholder?: boolean;
}) {
  return (
    <div className={`bg-navy p-6 relative overflow-hidden h-full ${accent ? "ring-1 ring-orange/40" : ""}`}>
      {accent && <div className="absolute top-0 left-0 right-0 h-0.5 bg-orange" />}
      <div className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 mb-4">{label}</div>
      <div className={`text-2xl md:text-3xl font-medium tracking-tighter tabular-nums ${accent ? "text-orange" : "text-offwhite"}`}>
        {placeholder ? "—" : valueDisplay}
        {!placeholder && unit && <span className="text-sm md:text-base text-offwhite/50 ml-2 tracking-normal">{unit}</span>}
      </div>
      {!placeholder &&
        notes?.filter(Boolean).map((n, i) => (
          <div key={i} className="text-[11px] leading-snug text-offwhite/40 mt-3">
            {n}
          </div>
        ))}
    </div>
  );
}

/* ============ Work stages ============ */
function WorkStages() {
  const stages = [
    { t: "Экспертная диагностика", d: "Изучаем бизнес, услуги, конкурентов, сезонность и текущую рекламную систему." },
    { t: "Стратегия рекламных сценариев", d: "Определяем, какие услуги, аудитории и форматы рекламы принесут максимальный результат." },
    { t: "Подготовка посадочных страниц", d: "Проверяем соответствие страниц рекламным сценариям и устраняем причины потери заявок." },
    { t: "Запуск и обучение рекламной системы", d: "Запускаем рекламные кампании, собираем первые данные и обучаем стратегии на целевых действиях." },
    { t: "Масштабирование успешных сценариев", d: "Перераспределяем бюджет в пользу наиболее эффективных направлений и расширяем охват." },
    { t: "Рост количества заявок", d: "Оцениваем проект по стоимости заявки, количеству обращений и влиянию рекламы на продажи." },
  ];
  return (
    <Section id="Этапы" tag="Из чего состоит работа" title="Пошаговая работа над системой привлечения заявок">
      <Reveal>
        <p className="max-w-3xl text-base md:text-lg text-offwhite/75 leading-relaxed mb-10">
          Мы не начинаем с запуска объявлений. Сначала определяем, как потенциальные клиенты ищут ваши услуги, какие сценарии
          приводят к заявкам и какие изменения необходимы, чтобы реклама стала стабильным источником обращений.
        </p>
      </Reveal>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {stages.map((s, i) => (
          <Reveal key={s.t} delay={i * 80}>
            <div className="bg-surface ring-1 ring-white/10 p-8 h-full hover:ring-orange/40 transition-colors relative">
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
        <p className="mt-10 max-w-3xl text-sm md:text-base text-orange leading-relaxed">
          Мы последовательно выстраиваем рекламную систему, которая развивается вместе с вашим бизнесом и обеспечивает
          прогнозируемый поток заявок.
        </p>
      </Reveal>
    </Section>
  );
}

/* ============ Benefits ============ */
function Benefits() {
  const cards = [
    { t: "Рост количества заявок", d: "Привлекаем больше целевых обращений за счёт правильной структуры рекламной системы." },
    { t: "Прозрачное распределение бюджета", d: "Каждый рубль работает на наиболее эффективные направления." },
    { t: "Снижение стоимости обращения", d: "Регулярная оптимизация помогает уменьшать стоимость привлечения клиента без потери качества заявок." },
    { t: "Рост доверия", d: "Посадочные страницы, кейсы и экспертные материалы повышают конверсию в обращение." },
    { t: "Масштабируемая рекламная система", d: "По мере появления новых услуг и направлений рекламная система развивается вместе с компанией." },
    { t: "Основа для дальнейшего роста", d: "Контекстная реклама интегрируется с SEO, аналитикой, CRM и другими каналами, формируя единую систему привлечения клиентов." },
  ];
  return (
    <Section id="Результат" tag="Что получает бизнес" title="Вы получаете не контекстную рекламу, а прогнозируемый канал привлечения клиентов">
      <Reveal>
        <p className="max-w-3xl text-base md:text-lg text-offwhite/75 leading-relaxed mb-10">
          Мы создаём рекламную систему, которая помогает получать стабильный поток обращений, эффективно распределять бюджет
          и масштабировать привлечение клиентов по мере развития бизнеса.
        </p>
      </Reveal>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((c, i) => (
          <Reveal key={c.t} delay={i * 80}>
            <div className="bg-surface ring-1 ring-white/10 p-8 h-full hover:ring-orange/40 hover:-translate-y-1 transition-all group">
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

/* ============ Cases ============ */



function Cases() {
  return (
    <Section id="Кейсы" tag="Кейсы" title="Этот подход уже приносит компаниям прогнозируемый поток заявок">
      <Reveal>
        <p className="max-w-3xl text-base md:text-lg text-offwhite/75 leading-relaxed mb-10">
          Мы оцениваем результат не количеством кликов или показов. Главный показатель эффективности — количество обращений,
          стоимость привлечения клиента и влияние рекламы на развитие бизнеса.
        </p>
      </Reveal>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {LAND_CASES.map((c, i) => (
          <Reveal key={c.slug} delay={i * 120}>
            <div className="bg-surface ring-1 ring-white/10 p-8 flex flex-col justify-between min-h-[380px] h-full group hover:ring-orange/40 transition-all duration-300 hover:-translate-y-1">
              <div>
                <div className="inline-block px-2 py-1 bg-orange/10 text-orange text-[10px] font-mono uppercase tracking-widest mb-6">{c.tag}</div>
                <h3 className="text-xl md:text-2xl font-bold uppercase tracking-tighter mb-8">{c.heading}</h3>
                <div className="space-y-4 border-t border-white/10 pt-6">
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 mb-1">Было</div>
                    <div className="text-base font-medium text-offwhite/60 tabular-nums">{c.before}</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 mb-1">Сделали</div>
                    <div className="text-xs text-offwhite/70">{c.did}</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-orange mb-1">Получили</div>
                    <div className="text-base font-medium tabular-nums">{c.got}</div>
                  </div>
                </div>
              </div>
              <div className="mt-8">
                <div className="flex items-end justify-between mb-6">
                  <div>
                    <div className="text-5xl font-medium text-orange tracking-tighter tabular-nums">{c.metric}</div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 mt-2">{c.metricNote}</div>
                  </div>
                </div>
                <Link
                  to={`/context/landscape-design/cases/${c.slug}`}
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

/* ============ Why Reactivno ============ */
function WhyReactivno() {
  const rows = [
    ["Запускает рекламные кампании", "Строит систему привлечения заявок"],
    ["Работает с объявлениями", "Анализирует рынок, спрос и экономику бизнеса"],
    ["Оптимизирует ставки", "Оптимизирует всю воронку привлечения клиента"],
    ["Оценивает CTR и CPC", "Оценивает стоимость заявки и влияние рекламы на продажи"],
    ["Ведёт рекламу", "Развивает систему, которая масштабируется вместе с бизнесом"],
  ];
  return (
    <Section id="ПочемуМы" tag="Почему выбирают Re:активно" title="Почему компании по ландшафтному дизайну выбирают Re:активно">
      <Reveal>
        <p className="max-w-3xl text-base md:text-lg text-offwhite/75 leading-relaxed mb-10">
          Большинство агентств начинают работу с настройки рекламного кабинета. Мы начинаем с понимания бизнеса, поведения
          клиентов и коммерческого спроса. Нас интересует не количество кликов, а то, каким образом реклама становится
          прогнозируемым источником новых клиентов.
        </p>
      </Reveal>
      <div className="ring-1 ring-white/10 overflow-hidden">
        <div className="grid grid-cols-2 bg-navy-deep/60">
          <div className="p-5 md:p-6 text-[10px] md:text-xs font-mono uppercase tracking-widest text-offwhite/40 border-r border-white/10">Типовое агентство</div>
          <div className="p-5 md:p-6 text-[10px] md:text-xs font-mono uppercase tracking-widest text-orange bg-orange/5">Re:активно</div>
        </div>
        {rows.map(([a, b], i) => (
          <Reveal key={i} delay={i * 60}>
            <div className="grid grid-cols-2 border-t border-white/5">
              <div className="p-5 md:p-6 text-sm text-offwhite/60 border-r border-white/10">{a}</div>
              <div className="p-5 md:p-6 text-sm text-offwhite/95 bg-orange/5 font-medium">{b}</div>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal delay={200}>
        <blockquote className="mt-10 bg-surface ring-1 ring-orange/30 p-8 md:p-10 max-w-4xl">
          <p className="text-lg md:text-2xl font-bold uppercase tracking-tight leading-snug text-balance">
            «Мы не начинаем работу с рекламного кабинета. Мы начинаем её с понимания вашего рынка и расчёта потенциала роста.»
          </p>
        </blockquote>
      </Reveal>
    </Section>
  );
}

/* ============ Team ============ */
function Team() {
  const ads = [
    { name: "Юлия", role: "Руководитель контекстной рекламы", desc: "Строит стратегию рекламных кампаний так, чтобы каналы окупались и масштабировались по экономике.", photo: yuliyaPhoto.url },
    { name: "Владислав", role: "Контекстолог-стратег", desc: "Настраивает и оптимизирует рекламные кампании для максимальной отдачи от бюджета.", photo: vladislavPhoto.url },
  ];
  const content = [
    { name: "Наталья", role: "Копирайтер", desc: "Создаёт тексты, которые работают на конверсию и отвечают требованиям поисковых систем.", photo: natalyaPhoto.url },
  ];
  const dev = [
    { name: "Елена-Лилиана", role: "Менеджер проектов", desc: "Координирует команду и следит за тем, чтобы проект двигался по плану и по срокам.", photo: elenaPhoto.url },
    { name: "Ярослав", role: "Lead Веб-разработчик", desc: "Обеспечивает скорость, безопасность, техническую устойчивость и готовность сайта к масштабированию.", photo: yaroslavPhoto.url },
  ];
  return (
    <Section id="Команда" tag="Команда" title="Над вашим проектом работает единая команда">
      <div className="space-y-14">
        <TeamGroup label="Реклама" members={ads} />
        <TeamGroup label="Контент" members={content} />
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
    { q: "Когда мы увидим первые заявки?", a: "После запуска рекламных кампаний заявки могут появиться уже в первые дни. Однако для получения стабильных результатов требуется накопление статистики и последовательная оптимизация рекламной системы." },
    { q: "Можно ли работать с существующим сайтом?", a: "Да. Перед началом проекта мы оцениваем, насколько сайт соответствует рекламным сценариям. Если доработка не требуется — запускаем рекламу на существующий сайт." },
    { q: "Почему нельзя просто запустить рекламу без подготовки?", a: "Потому что стоимость заявки зависит не только от рекламы. Если сайт не соответствует ожиданиям пользователя, рекламный бюджет будет расходоваться значительно менее эффективно." },
    { q: "Что будет, если спрос сезонный?", a: "Мы заранее учитываем сезонность и строим рекламную стратегию с учётом изменений спроса в течение года, используя разные сценарии для высокого и низкого сезона." },
    { q: "Как оценивается результат?", a: "Мы оцениваем: стоимость заявки, количество обращений, распределение бюджета, динамику эффективности и влияние рекламы на развитие бизнеса." },
    { q: "Что потребуется от нашей компании?", a: "Информация об услугах, доступы к рекламным кабинетам (если они уже существуют), аналитике и сайту. Всю аналитическую и стратегическую работу команда Re:активно берёт на себя." },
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
                <button onClick={() => setOpen(isOpen ? null : i)} className="w-full flex items-center justify-between p-6 text-left hover:bg-surface transition-colors">
                  <div className="flex items-center gap-6">
                    <span className="text-[10px] font-mono text-orange tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-base font-bold uppercase tracking-tight">{it.q}</span>
                  </div>
                  <span className={`text-orange text-2xl leading-none transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>+</span>
                </button>
                <div className="overflow-hidden transition-[grid-template-rows] duration-500 ease-out grid" style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}>
                  <div className="overflow-hidden">
                    <div className="px-6 pb-6 pl-[74px] text-sm text-offwhite/70 leading-relaxed max-w-[76ch]">{it.a}</div>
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
    "изучим текущую рекламную систему",
    "покажем, где теряются заявки",
    "оценим потенциал роста",
    "определим наиболее перспективные направления",
    "подготовим рекомендации по развитию рекламы",
  ];
  return (
    <section id="cta" className="px-6 py-24 bg-navy">
      <div className="max-w-[1600px] mx-auto bg-surface ring-1 ring-orange/30 p-8 md:p-12 lg:p-16 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
        <div className="absolute top-0 right-0 w-64 h-64 bg-orange/10 blur-3xl pointer-events-none" />
        <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <Reveal>
            <div className="flex items-center gap-2 mb-6">
              <span className="size-2 bg-orange animate-pulse" />
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-orange">Экспертный разбор · без обязательств</span>
            </div>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-[0.95] text-balance">
              Узнайте, какой потенциал роста есть у вашей <span className="text-orange">рекламной системы</span>
            </h2>
            <p className="text-sm text-offwhite/60 mt-6 max-w-[52ch]">
              После встречи вы получите понимание текущей ситуации и возможных точек роста без каких-либо обязательств.
            </p>
            <div className="mt-8 text-left">
              <div className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 mb-4">На экспертном разборе мы</div>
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
          <Reveal delay={150} className="w-full">
            <Bitrix24InlineForm />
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
          <Link to="/context" className="hover:text-orange transition-colors">Контекстная реклама</Link>
          <span className="text-offwhite/30">/</span>
          <span className="text-offwhite/80">Контекстная реклама для компаний по ландшафтному дизайну</span>
        </nav>
        <button type="button" onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-offwhite/70 hover:text-orange transition-colors border-l border-white/10 pl-3 md:pl-4">
          <span aria-hidden>←</span> Назад
        </button>
      </div>
    </div>
  );
}

/* ============ Page ============ */
export default function ContextLandscapeDesignPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
    const prevTitle = document.title;
    document.title = "Контекстная реклама для компаний по ландшафтному дизайну | Re:активно";
    const meta = document.querySelector('meta[name="description"]');
    const prevDesc = meta?.getAttribute("content") ?? null;
    if (meta) {
      meta.setAttribute(
        "content",
        "Прогнозируемый канал заявок для компаний по ландшафтному дизайну: Поиск, РСЯ и ретаргетинг с расчётом потенциала, KPI и дорожной картой развития рекламной системы.",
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
      <MarketResearch />
      <PreProjectForecast />
      <Calculator />
      <WorkStages />
      <Benefits />
      <Cases />
      <WhyReactivno />
      <Team />
      <FAQ />
      <FinalCTA />
      <Articles />
      <SiteFooter />
    </div>
  );
}
