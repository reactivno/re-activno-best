import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useReveal, useCountUp } from "@/hooks/use-reveal";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import BitrixForm from "@/components/BitrixForm";
import TeamCompact from "@/components/sections/TeamCompact";
import { AGRO_CASES } from "@/lib/agroCases";
import { BLOG_ARTICLES } from "@/lib/blogArticles";

const AGRO_ARTICLE_SLUGS = [
  "kak-uvelichit-prodazhi-bez-rosta-reklamnogo-byudzheta",
  "kak-my-rasschityvaem-potencial-seo-do-nachala-proekta",
  "kak-klient-ishchet-zapchasti-dlya-selkhoztekhniki",
  "15-oshibok-katalogov-proizvoditeley-selkhoztekhniki",
  "pochemu-proizvoditeli-selkhoztekhniki-zavisyat-ot-dilerov",
  "pochemu-sayt-proizvoditelya-selkhoztekhniki-ne-prinosit-zayavki",
  "kogda-seo-nachinaet-okupatsya-u-proizvoditeley-selkhoztekhniki",
  "pochemu-poisk-po-artikulam-prinosit-samyh-goryachih-klientov",
  "pochemu-katalog-zapasnyh-chastey-glavnyy-instrument-prodazh",
  "pochemu-bolshie-katalogi-ne-rabotayut-bez-pravilnoy-struktury",
];

function Articles() {
  const trackRef = useRef<HTMLDivElement>(null);
  const articles = useMemo(
    () =>
      AGRO_ARTICLE_SLUGS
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
    <section id="Статьи" className="py-12 md:py-20 px-6 border-t border-white/5 bg-navy-deep/40">
      <div className="max-w-[1600px] mx-auto">
        <Reveal>
          <div className="mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="min-w-0">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-orange block mb-4">// Экспертиза</span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter leading-[0.95] text-balance">
                Материалы для компаний по продаже запчастей для сельхозтехники
              </h2>
            </div>
            <p className="text-sm text-offwhite/60 min-w-0">
              Практические материалы по SEO, структуре каталогов и привлечению прямых заявок для производителей сельскохозяйственной техники и запчастей.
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

const anastasiyaPhoto = { url: "/images/team/anastasiya.webp" };
const natalyaPhoto = { url: "/images/team/natalya.webp" };
const antonPhoto = { url: "/images/team/anton.jpg" };
const elenaPhoto = { url: "/images/team/elena.png" };
const yaroslavPhoto = { url: "/images/team/yaroslav.webp" };

// Popup form triggered by CTA button clicks
const B24_CLICK_FORM = "click/240/uwbjjg";
const B24_CLICK_LOADER = "https://cdn-ru.bitrix24.ru/b2952919/crm/form/loader_240.js";
// Inline form embedded inside the "Экспертный разбор" block
const B24_INLINE_FORM = "inline/238/whhdbh";
const B24_INLINE_LOADER = "https://cdn-ru.bitrix24.ru/b2952919/crm/form/loader_238.js";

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
    <div className="w-full bg-navy/40 ring-1 ring-white/10 rounded-2xl p-2 md:p-3">
      <BitrixForm src={B24_INLINE_LOADER} data={B24_INLINE_FORM} />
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
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-offwhite/40">— КАТАЛОГ</span>
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-orange">· SEO</span>
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-offwhite/40">· АРТИКУЛЫ</span>
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-offwhite/40">· АНАЛИТИКА</span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <Reveal delay={80}>
              <h1 className="text-[2rem] sm:text-[2.25rem] md:text-5xl lg:text-6xl font-bold uppercase leading-[1.05] tracking-tight text-balance">
                Прогнозируемый поток заказов <span className="text-orange">на запчасти сельхозтехники</span> через поисковый спрос
              </h1>
            </Reveal>
            <Reveal delay={180}>
              <p className="mt-5 md:mt-8 text-sm md:text-base lg:text-lg text-offwhite/60 leading-relaxed">
                До начала проекта рассчитываем потенциал роста, анализируем структуру каталога,
                оцениваем поисковый спрос и показываем, сколько заказов может приносить органический
                поиск. Формируем план развития с измеримыми KPI и прозрачной дорожной картой.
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
    { l: "Потенциал поискового спроса", v: 42600, unit: "запросов / мес", spark: [2, 4, 6, 8, 10, 13, 16, 18], color: "#FF6B1A" },
    { l: "Размер каталога (SKU)", v: 18400, unit: "товарных позиций", spark: [3, 4, 5, 6, 7, 8, 9, 10], color: "rgba(245,247,250,0.4)" },
    { l: "Потерянные поисковые запросы", v: 12800, unit: "не охвачено сайтом", spark: [10, 9, 8, 7, 6, 5, 4, 3], color: "#FF6B1A" },
    { l: "Индексация товарных страниц", v: 34, unit: "% от каталога", spark: [1, 2, 2, 3, 3, 4, 4, 5], color: "rgba(245,247,250,0.4)" },
    { l: "Потенциал роста заказов", v: 780, unit: "обращений / мес", spark: [1, 2, 3, 4, 5, 6, 8, 10], color: "#FF6B1A" },
    { l: "KPI проекта", v: 25, unit: "× к текущим заказам", spark: [1, 2, 3, 5, 7, 10, 14, 18], color: "#FF6B1A", accent: true },
  ];

  return (
    <div className="bg-surface ring-1 ring-white/10 rounded-md p-4 md:p-5 shadow-2xl shadow-black/40">
      <div className="flex items-center justify-between mb-4 md:mb-5">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 bg-orange rounded-full animate-pulse" />
          <span className="text-[10px] font-mono uppercase tracking-widest text-offwhite/50">
            Проект · Каталог сельхоззапчастей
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
        <span className="text-offwhite/40">Модель на реальных проектах ниши</span>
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
function Section({ id, tag, title, children }: { id: string; tag: string; title: ReactNode; children: ReactNode }) {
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

/* ============ For whom ============ */
function ForWhom() {
  const items = [
    { code: "01", title: "Производители запчастей", desc: "Развивают собственное производство и увеличивают прямые продажи." },
    { code: "02", title: "Официальные дилеры", desc: "Расширяют присутствие в поиске и снижают зависимость от дилерской сети." },
    { code: "03", title: "Интернет-магазины", desc: "Масштабируют продажи через развитие каталога и товарных страниц." },
    { code: "04", title: "Дистрибьюторы", desc: "Охватывают новые регионы и увеличивают количество входящих заявок." },
    { code: "05", title: "Сервисные компании", desc: "Привлекают клиентов на ремонт и продажу запасных частей." },
    { code: "06", title: "Поставщики комплектующих", desc: "Развивают продажи по техническим запросам, артикулам и моделям техники." },
  ];
  return (
    <Section id="Сегменты" tag="Для кого" title="Продукт разработан для компаний рынка сельхоззапчастей">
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

/* ============ Problem / Losing demand ============ */
function LosingDemand() {
  return (
    <Section id="Проблема" tag="Почему это происходит" title="Большинство производителей и поставщиков сельхоззапчастей продолжают терять поисковый спрос">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Reveal className="lg:col-span-6">
          <div className="bg-surface ring-1 ring-white/10 p-8 h-full">
            <p className="text-base md:text-lg text-offwhite/75 leading-relaxed">
              Компании инвестируют в рекламу, участвуют в отраслевых выставках, развивают
              дилерскую сеть и расширяют ассортимент. Но при этом тысячи потенциальных
              покупателей ежедневно не находят их в поиске.
            </p>
            <p className="mt-5 text-base md:text-lg text-offwhite/75 leading-relaxed">
              Основная причина — каталог не работает как инструмент привлечения клиентов.
              Он не охватывает весь поисковый спрос, плохо индексируется и не помогает
              быстро найти нужную деталь.
            </p>
            <ul className="mt-8 space-y-3">
              {["Рост стоимости рекламы", "Потеря органического спроса", "Недополученные заказы"].map((t) => (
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
              <span className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40">Динамика рынка · 24 мес</span>
              <span className="text-[10px] font-mono uppercase tracking-widest text-orange">LIVE</span>
            </div>
            <DivergenceChart />
            <div className="mt-6 grid grid-cols-2 gap-4 text-xs">
              <div className="flex items-center gap-2 text-offwhite/70">
                <span className="w-3 h-0.5 bg-destructive" /> Рост рекламных расходов
              </div>
              <div className="flex items-center gap-2 text-offwhite/70">
                <span className="w-3 h-0.5 bg-offwhite/40" /> Заявок из поиска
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
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="w-full h-40">
      {[0.25, 0.5, 0.75].map((f) => (
        <line key={f} x1={0} x2={w} y1={h * f} y2={h * f} stroke="rgba(255,255,255,0.05)" strokeWidth={0.3} />
      ))}
      <polyline fill="none" stroke="rgba(245,247,250,0.5)" strokeWidth="0.8" points={line(leads, 42)} strokeLinecap="round" />
      <polyline fill="none" stroke="#EF4444" strokeWidth="1.1" points={line(ads, 42)} strokeLinecap="round" />
    </svg>
  );
}

/* ============ Recognize yourself ============ */
function Recognize() {
  const items = [
    "Каталог содержит тысячи товаров, но заявки приходят только на небольшую их часть",
    "Покупатели ищут детали по артикулу или модели техники, но не могут быстро найти нужную позицию",
    "Большая часть новых клиентов приходит через дилеров, а не через сайт",
    "Каталог постоянно расширяется, но органический трафик практически не растёт",
    "Самописная CMS или устаревшая платформа усложняют развитие сайта",
    "Компания инвестирует в рекламу, но поисковый спрос используется лишь частично",
  ];
  return (
    <Section id="Узнали" tag="Узнали себя?" title="Если вы узнали хотя бы 2–3 пункта — потенциал роста уже есть">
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
              Большинство производителей сталкиваются одновременно с несколькими из этих
              проблем. Именно поэтому потенциал роста часто находится не в рекламе, а в
              правильной организации каталога и работе с поисковым спросом.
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
  const catalog = ["Каталог", "Категория", "Подкатегория", "Товар"];
  const client = ["Поломка техники", "Артикул / OEM", "Поиск", "Нужная деталь", "Заказ"];
  return (
    <Section id="Почему" tag="Почему так происходит" title="Клиенты ищут не каталог. Они ищут конкретную деталь, которую нужно найти за несколько секунд">
      <Reveal>
        <div className="w-full">
          <p className="text-base md:text-lg text-offwhite/75 leading-relaxed">
            Когда выходит из строя техника, решение принимается быстро. Покупатель не изучает
            десятки страниц сайта. Он знает: артикул, модель техники, производителя, название узла.
          </p>
          <p className="mt-4 text-base md:text-lg text-offwhite/75 leading-relaxed">
            Если сайт не помогает быстро найти нужную деталь, пользователь уходит к конкуренту.
            Проблема большинства сайтов заключается не в отсутствии товаров, а в том, что каталог
            не соответствует тому, как люди ищут запчасти в поисковых системах.
          </p>
        </div>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-6 items-stretch">
        <Reveal>
          <div className="bg-surface ring-1 ring-white/10 p-8 h-full">
            <div className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 mb-6">Как устроен обычный каталог</div>
            <div className="space-y-3">
              {catalog.map((t, i) => (
                <div key={t}>
                  <div className="bg-navy ring-1 ring-white/10 px-4 py-3 text-sm">{t}</div>
                  {i < catalog.length - 1 && <div className="text-center text-offwhite/30 my-1">↓</div>}
                </div>
              ))}
            </div>
            <div className="mt-6 text-xs text-offwhite/50 italic">Пользователь вынужден искать самостоятельно.</div>
          </div>
        </Reveal>

        <Reveal delay={120} className="hidden md:flex items-center">
          <div className="bg-orange/10 ring-1 ring-orange/40 px-4 py-6 text-orange text-[10px] font-mono uppercase tracking-widest text-center rotate-90 md:rotate-0 w-max">
            Каталог ≠ Поисковое<br />поведение клиента
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div className="bg-surface ring-1 ring-orange/30 p-8 h-full">
            <div className="text-[10px] font-mono uppercase tracking-widest text-orange mb-6">Как ищет клиент</div>
            <div className="space-y-3">
              {client.map((t, i) => (
                <div key={t}>
                  <div className="bg-navy ring-1 ring-orange/30 px-4 py-3 text-sm">{t}</div>
                  {i < client.length - 1 && <div className="text-center text-orange/60 my-1">↓</div>}
                </div>
              ))}
            </div>
            <div className="mt-6 text-xs text-offwhite/50 italic">Пользователь хочет попасть сразу на нужную страницу.</div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/* ============ How we solve ============ */
function HowWeSolve() {
  const nodes = [
    { t: "Анализ отрасли и бизнеса", d: "Изучаем ассортимент, структуру каталога, конкурентов и поисковый спрос." },
    { t: "Проектирование структуры", d: "Формируем архитектуру каталога, соответствующую тому, как клиенты ищут детали." },
    { t: "Развитие товарных страниц", d: "Создаём условия, чтобы каждая категория и карточка товара могли привлекать органический трафик." },
    { t: "Масштабирование поискового спроса", d: "Охватываем запросы по брендам, моделям техники, артикулам и типам деталей." },
    { t: "Рост количества заказов", d: "Измеряем результат не позициями сайта, а количеством обращений и заказов." },
  ];
  return (
    <Section id="Решение" tag="Как мы решаем задачу" title="Мы превращаем каталог запасных частей в систему получения заказов">
      <Reveal>
        <p className="text-base md:text-lg text-offwhite/75 leading-relaxed mb-10">
          Мы начинаем не с продвижения сайта. Мы начинаем с анализа того, как устроен ваш каталог,
          какие запросы используют покупатели и где компания теряет потенциальных клиентов.
          После этого строим систему, которая масштабируется вместе с ассортиментом и помогает
          получать больше целевых обращений.
        </p>
      </Reveal>
      <div className="relative bg-surface ring-1 ring-white/10 p-6 md:p-10 rounded-sm">
        <div className="relative grid grid-cols-1 md:grid-cols-5 gap-4">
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
      <Reveal delay={200}>
        <p className="mt-8 text-base md:text-lg font-bold text-orange leading-snug">
          Мы строим систему, которая развивается вместе с вашим каталогом и становится
          долгосрочным источником новых заказов.
        </p>
      </Reveal>
    </Section>
  );
}

/* ============ Pre-project forecast ============ */
function PreProjectForecast() {
  const cards = [
    { t: "Потенциал поискового спроса", d: "Определяем, какой объём целевых запросов ещё не охвачен вашим сайтом." },
    { t: "Потенциал роста заказов", d: "Оцениваем, как увеличение поискового охвата может повлиять на количество обращений." },
    { t: "Приоритетные направления развития", d: "Показываем категории, бренды, модели техники и группы товаров, которые способны дать наибольший прирост." },
    { t: "План работ и KPI", d: "Формируем дорожную карту проекта с понятными этапами и измеримыми показателями." },
  ];
  return (
    <Section id="Прогноз" tag="Перед началом проекта" title="Перед стартом проекта мы рассчитываем потенциал роста именно для вашей компании">
      <Reveal>
        <p className="text-base md:text-lg text-offwhite/75 leading-relaxed mb-10">
          Каждый проект начинается с анализа текущей ситуации. Мы изучаем структуру каталога,
          поисковый спрос, конкурентов и текущее состояние сайта, чтобы определить реальные
          точки роста. До начала работ вы получаете предварительный прогноз развития проекта
          и понимаете, за счёт каких изменений можно увеличить количество заказов из поиска.
        </p>
      </Reveal>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          {cards.map((c, i) => (
            <Reveal key={c.t} delay={i * 80}>
              <div className="bg-surface ring-1 ring-white/10 p-8 h-full hover:ring-orange/40 transition-colors">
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
          <div className="bg-surface ring-1 ring-white/10 p-8 h-full flex flex-col">
            <div className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 mb-4">Аналитическая панель</div>
            <MiniForecast />
            <div className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-offwhite/50">KPI проекта</span>
                <span className="text-orange font-mono">×25 к заказам</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-offwhite/50">Точек роста</span>
                <span className="font-mono">27</span>
              </div>
              <div className="flex justify-between">
                <span className="text-offwhite/50">Статус анализа</span>
                <span className="text-orange font-mono">готов</span>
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
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="w-full h-24">
      <defs>
        <linearGradient id="mfg" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#FF6B1A" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#FF6B1A" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon fill="url(#mfg)" points={`0,${h} ${points} ${w},${h}`} />
      <polyline fill="none" stroke="#FF6B1A" strokeWidth="0.8" points={points} />
    </svg>
  );
}

/* ============ Calculator ============ */

const REGIONS = [
  { value: "225", label: "Россия" },
  { value: "10995", label: "Краснодарский край" },
  { value: "11029", label: "Ростовская область" },
  { value: "10672", label: "Воронежская область" },
  { value: "10645", label: "Белгородская область" },
  { value: "11119", label: "Татарстан" },
  { value: "11131", label: "Самарская область" },
  { value: "11235", label: "Алтайский край" },
  { value: "11069", label: "Ставропольский край" },
];

const AGRO_SEGMENTS: { slug: string; label: string }[] = [
  { slug: "parts_tractors", label: "Запчасти для тракторов" },
  { slug: "parts_combines", label: "Запчасти для комбайнов" },
  { slug: "parts_tillage", label: "Запчасти для почвообрабатывающей техники" },
  { slug: "parts_seeding", label: "Запчасти для посевной техники" },
  { slug: "parts_sprayers", label: "Запчасти для опрыскивателей" },
  { slug: "parts_headers", label: "Запчасти для жаток" },
  { slug: "parts_forage", label: "Запчасти для кормозаготовительной техники" },
  { slug: "parts_spreaders", label: "Запчасти для разбрасывателей удобрений" },
  { slug: "parts_grain_cleaning", label: "Запчасти для зерноочистительной техники" },
  { slug: "parts_universal", label: "Универсальные запчасти и расходники" },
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
  invalid_city: "Такого региона нет в справочнике. Выберите другой.",
  invalid_object_type: "Выберите хотя бы одну категорию.",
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
  const [region, setRegion] = useState(REGIONS[0].value);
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
    if (!segOpen) return;
    const onDown = (e: MouseEvent) => {
      if (segRef.current && !segRef.current.contains(e.target as Node)) setSegOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSegOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [segOpen]);

  async function handleCalculate() {
    const now = Date.now();
    if (now - lastClickRef.current < 400) return;
    lastClickRef.current = now;
    setData(null);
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
    const regionTitle = REGIONS.find((r) => r.value === region)?.label ?? region;
    const segmentTitles: Record<string, string> = {};
    for (const s of segments) {
      const found = AGRO_SEGMENTS.find((x) => x.slug === s);
      if (found) segmentTitles[s] = found.label;
    }
    const body: Record<string, unknown> = {
      cityId: region,
      regionTitle,
      calculator: "Сельхозтехника",
      segments,
      segmentTitles,
      currentTraffic,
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
      try { json = (await res.json()) as WordstatSuccess | WordstatError; } catch { json = null; }
      if (!res.ok || !json || json.success !== true) {
        const code =
          json?.success === false ? json.error?.code : undefined;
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
  const disabled = status === "loading" || segments.length === 0 || !site.trim();

  return (
    <Section id="calc-section" tag="Калькулятор потенциала" title="Рассчитайте потенциал роста для вашей компании">
      <Reveal>
        <p className="text-sm md:text-base text-offwhite/60 mb-10 leading-relaxed">
          Ответьте на несколько вопросов, и мы подготовим предварительную оценку потенциала
          вашего проекта. Расчёт строится на реальных данных Яндекс Wordstat.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <Reveal className="lg:col-span-4">
          <div className="bg-surface ring-1 ring-white/10 p-8 space-y-6 h-full">
            <div>
              <label className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 block mb-3">Регионы</label>
              <select value={region} onChange={(e) => setRegion(e.target.value)} className="w-full bg-navy ring-1 ring-white/10 px-4 py-3 text-sm focus:ring-orange outline-none">
                {REGIONS.map((r) => (<option key={r.value} value={r.value}>{r.label}</option>))}
              </select>
            </div>
            <div className="relative" ref={segRef}>
              <label className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 block mb-3">Категории</label>
              {(() => {
                const allSelected = segments.length === AGRO_SEGMENTS.length;
                const triggerText =
                  segments.length === 0
                    ? "Выберите категории"
                    : allSelected
                      ? "Все категории"
                      : segments.length === 1
                        ? (AGRO_SEGMENTS.find((x) => x.slug === segments[0])?.label ?? "1 категория")
                        : `${AGRO_SEGMENTS.find((x) => x.slug === segments[0])?.label ?? ""} +${segments.length - 1}`;
                return (
                  <>
                    <button
                      type="button"
                      onClick={() => setSegOpen((v) => !v)}
                      aria-haspopup="listbox"
                      aria-expanded={segOpen}
                      className={`w-full flex items-center justify-between gap-3 bg-navy ring-1 ring-white/10 px-4 py-3 text-sm text-left focus:ring-orange outline-none transition-colors ${segOpen ? "ring-orange" : ""}`}
                    >
                      <span className={`truncate ${segments.length === 0 ? "text-offwhite/40" : "text-offwhite"}`}>
                        {triggerText}
                      </span>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className={`shrink-0 transition-transform ${segOpen ? "rotate-180" : ""}`} aria-hidden="true">
                        <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                    {segOpen && (
                      <div
                        role="listbox"
                        aria-multiselectable="true"
                        className="absolute z-20 mt-2 w-full max-h-72 overflow-auto bg-navy ring-1 ring-white/10 shadow-xl"
                      >
                        <button
                          type="button"
                          role="option"
                          aria-selected={allSelected}
                          onClick={() =>
                            setSegments(allSelected ? [] : AGRO_SEGMENTS.map((s) => s.slug))
                          }
                          className={`w-full flex items-center gap-3 py-2.5 px-3 text-xs text-left border-b border-white/10 transition-colors hover:bg-white/5 ${allSelected ? "text-orange" : "text-offwhite"}`}
                        >
                          <span className={`inline-flex items-center justify-center w-[14px] h-[14px] ring-1 ${allSelected ? "bg-orange ring-orange text-navy" : "ring-white/30 text-transparent"}`}>
                            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                              <path d="M2 5.2L4 7.2L8 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </span>
                          <span className="font-medium uppercase tracking-wider">Все</span>
                        </button>
                        {AGRO_SEGMENTS.map((s) => {
                          const active = segments.includes(s.slug);
                          return (
                            <button
                              key={s.slug}
                              type="button"
                              role="option"
                              aria-selected={active}
                              onClick={() =>
                                setSegments((prev) =>
                                  prev.includes(s.slug) ? prev.filter((x) => x !== s.slug) : [...prev, s.slug]
                                )
                              }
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
                  </>
                );
              })()}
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
              {status === "loading" ? "Считаем…" : "Получить предварительный расчёт"}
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
                <Bitrix24Button className="bg-orange text-navy font-medium tracking-tight py-3 px-6 hover:bg-orange/90 transition-colors whitespace-nowrap">
                  Анализ трафика
                </Bitrix24Button>
              </div>
            )}
          </div>

          {status === "idle" && (
            <div className="bg-surface ring-1 ring-white/10 p-6 text-sm text-offwhite/60">
              Выберите регион и категории, задайте текущий трафик и нажмите «Получить предварительный расчёт» — прогноз строится на реальных данных Яндекс Wordstat.
            </div>
          )}
        </div>
      </div>
      <CalculatorLeadForm />
    </Section>
  );
}

/* ============ CTA block right under Calculator — opens Bitrix24 popup form ============ */
function CalculatorLeadForm() {
  return (
    <div id="ЭкспертныйРазборCTA" className="mt-10 md:mt-14">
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
              <Bitrix24Button className="w-full lg:w-auto inline-flex items-center justify-center gap-2 bg-orange hover:bg-orange/90 text-white font-semibold text-sm sm:text-base md:text-lg px-4 sm:px-6 md:px-8 py-3.5 sm:py-4 md:py-5 rounded-lg transition-all shadow-lg shadow-orange/20 hover:shadow-orange/40 hover:-translate-y-0.5 text-center leading-tight break-words">
                <span>Записаться на экспертный разбор</span> <span aria-hidden>→</span>
              </Bitrix24Button>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

function CalcResult({ label, value, valueDisplay, note, accent, placeholder }: { label: string; value?: number; valueDisplay?: string; note: string; accent?: boolean; placeholder?: boolean }) {
  const animated = useCountUp(value ?? 0, { duration: 900 });
  const rendered = placeholder ? "—" : valueDisplay ?? Math.round(animated).toLocaleString("ru-RU");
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
          <linearGradient id="fcAgro" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#FF6B1A" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#FF6B1A" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon fill="url(#fcAgro)" points={`0,${h} ${points} ${w},${h}`} />
        <polyline fill="none" stroke="#FF6B1A" strokeWidth="0.8" points={points} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div className="absolute inset-x-0 bottom-0 flex justify-between text-[9px] font-mono text-offwhite/30">
        {data.map((_, i) => (<span key={i}>M{i + 1}</span>))}
      </div>
    </div>
  );
}

/* ============ Work stages ============ */
function WorkStages() {
  const stages = [
    { t: "Экспертная диагностика", d: "Изучаем бизнес, ассортимент, структуру каталога и поисковый спрос." },
    { t: "Стратегия развития", d: "Определяем точки роста, формируем дорожную карту проекта и расставляем приоритеты." },
    { t: "Развитие структуры каталога", d: "Проектируем страницы категорий, брендов, моделей техники и товарных групп в соответствии с поисковым спросом." },
    { t: "Развитие контента", d: "Улучшаем карточки товаров, категории и информационные разделы, чтобы они помогали пользователям находить нужные решения." },
    { t: "Рост поисковой видимости", d: "Расширяем охват по запросам, связанным с брендами, моделями техники, артикулами и типами деталей." },
    { t: "Рост количества заказов", d: "Оцениваем результат по количеству обращений, заявок и заказов, а не только по позициям сайта." },
  ];
  return (
    <Section id="Этапы" tag="Из чего состоит работа" title="Пошаговая работа над ростом количества заказов">
      <Reveal>
        <p className="text-base md:text-lg text-offwhite/75 leading-relaxed mb-10">
          Мы не начинаем с продвижения отдельных страниц. Мы последовательно выстраиваем систему,
          которая позволяет каталогу привлекать больше целевых клиентов и масштабироваться вместе
          с развитием бизнеса.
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
        <p className="mt-10 text-sm md:text-base text-orange leading-relaxed">
          Каждый следующий этап усиливает предыдущий и постепенно превращает сайт в стабильный
          канал привлечения новых заказов.
        </p>
      </Reveal>
    </Section>
  );
}

/* ============ Benefits ============ */
function Benefits() {
  const cards = [
    { t: "Рост количества заказов", d: "Сайт начинает привлекать больше целевых обращений по товарным запросам, брендам, моделям техники и артикулам." },
    { t: "Масштабируемый каталог", d: "Каждая новая категория, бренд или товар становится дополнительной точкой входа для потенциальных клиентов." },
    { t: "Снижение зависимости от рекламы", d: "Органический поиск становится стабильным источником заказов без постоянного увеличения рекламного бюджета." },
    { t: "Рост доверия", d: "Профессионально организованный каталог помогает быстрее находить нужные детали и повышает доверие покупателей." },
    { t: "Долгосрочный результат", d: "После создания правильной структуры каталог продолжает работать и приносить заявки даже при расширении ассортимента." },
    { t: "Основа для дальнейшего роста", d: "Каталог становится фундаментом для развития других каналов: контекстной рекламы, маркетплейсов, дилерских программ и контент-маркетинга." },
  ];
  return (
    <Section id="Результат" tag="Что получит бизнес" title="Вы получаете не SEO, а работающий канал привлечения заказов">
      <Reveal>
        <p className="text-base md:text-lg text-offwhite/75 leading-relaxed mb-10">
          Мы помогаем превратить сайт и каталог запасных частей в цифровую систему продаж,
          которая развивается вместе с вашим ассортиментом и регулярно привлекает новых клиентов
          из поиска.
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
    <Section id="Кейсы" tag="Кейсы" title="Это уже работает">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {AGRO_CASES.map((c, i) => (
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
                  to={`/seo/agro-machinery/cases/${c.slug}`}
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
    ["Продвигает сайт", "Развивает цифровую систему продаж"],
    ["Работает с отдельными страницами", "Проектирует структуру всего каталога"],
    ["Оценивает позиции", "Оценивает количество заказов и потенциал роста"],
    ["Выполняет стандартный аудит", "Анализирует бизнес, ассортимент и поисковый спрос"],
    ["Реагирует на текущие задачи", "Формирует стратегию развития каталога на годы вперёд"],
  ];
  return (
    <Section id="ПочемуМы" tag="Почему выбирают Re:активно" title="Почему производители и поставщики сельхоззапчастей выбирают Re:активно">
      <Reveal>
        <p className="text-base md:text-lg text-offwhite/75 leading-relaxed mb-10">
          Большинство агентств начинают работу с подбора ключевых слов и технических рекомендаций.
          Мы начинаем с понимания того, как устроен ваш бизнес, как развивается каталог и каким
          образом клиенты ищут запасные части.
        </p>
      </Reveal>
      <div className="ring-1 ring-white/10 overflow-hidden">
        <div className="grid grid-cols-2 bg-navy-deep/60">
          <div className="p-5 md:p-6 text-[10px] md:text-xs font-mono uppercase tracking-widest text-offwhite/40 border-r border-white/10">
            Обычное SEO-агентство
          </div>
          <div className="p-5 md:p-6 text-[10px] md:text-xs font-mono uppercase tracking-widest text-orange bg-orange/5">
            Re:активно
          </div>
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
        <blockquote className="mt-10 bg-surface ring-1 ring-orange/30 p-8 md:p-10">
          <p className="text-lg md:text-2xl font-bold uppercase tracking-tight leading-snug text-balance">
            «Мы не начинаем работу с обещаний. Мы начинаем её с понимания вашего бизнеса
            и расчёта потенциала роста.»
          </p>
        </blockquote>
      </Reveal>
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
    { q: "Когда мы увидим первые результаты?", a: "Первые изменения обычно становятся заметны после реализации базовых технических и структурных улучшений. Однако основной эффект достигается постепенно, по мере расширения структуры каталога и роста поисковой видимости. Перед стартом проекта мы обсуждаем реалистичные ожидания и формируем дорожную карту развития." },
    { q: "Можно ли работать с существующим сайтом?", a: "Да. Во многих проектах мы развиваем уже существующий сайт. Перед началом работ оцениваем его техническое состояние, структуру каталога и ограничения платформы. Если текущая система позволяет масштабироваться — развиваем её. Если нет — предлагаем варианты решения." },
    { q: "Работаете ли вы с большими каталогами?", a: "Да. Мы специализируемся на проектах с тысячами и десятками тысяч товарных позиций. Учитываем особенности структуры каталога, фильтрации, индексации, поиска по артикулам и моделей техники." },
    { q: "Если сайт работает на самописной CMS?", a: "Это не является препятствием. У нас есть опыт развития проектов на самописных системах управления. Перед началом работ определяем существующие ограничения и формируем план развития с учётом возможностей платформы." },
    { q: "Какие показатели используются для оценки результата?", a: "Мы оцениваем проект комплексно. В зависимости от задач компании это могут быть: рост количества целевых запросов, увеличение поисковой видимости, рост органического трафика, увеличение количества обращений, рост заказов, развитие структуры каталога." },
    { q: "Что потребуется от нашей компании?", a: "На старте проекта потребуется информация о продукции, ассортименте, особенностях бизнеса и доступы к необходимым системам. Основную аналитическую и проектную работу команда Re:активно берёт на себя." },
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
                <button onClick={() => setOpen(isOpen ? null : i)} className="w-full flex items-center justify-between gap-4 p-6 text-left hover:bg-surface transition-colors">
                  <div className="flex items-center gap-6 min-w-0 flex-1">
                    <span className="text-[10px] font-mono text-orange tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-base font-bold uppercase tracking-tight break-words">{it.q}</span>
                  </div>
                  <span className={`text-orange text-2xl leading-none transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>+</span>
                </button>
                <div className="overflow-hidden transition-[grid-template-rows] duration-500 ease-out grid" style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}>
                  <div className="overflow-hidden">
                    <div className="px-6 pb-6 pl-[74px] text-sm text-offwhite/70 leading-relaxed">{it.a}</div>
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
    "изучим структуру вашего каталога",
    "покажем, где теряется поисковый спрос",
    "определим основные точки роста",
    "оценим потенциал увеличения количества заказов",
    "подготовим рекомендации по развитию проекта",
  ];
  return (
    <section id="cta" className="px-6 py-12 md:py-20 bg-navy">
      <div className="max-w-[1600px] mx-auto bg-surface ring-1 ring-orange/30 p-8 md:p-16 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
        <div className="absolute top-0 right-0 w-64 h-64 bg-orange/10 blur-3xl pointer-events-none" />
        <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <Reveal className="text-left">
            <div className="flex items-center gap-2 mb-6">
              <span className="size-2 bg-orange animate-pulse" />
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-orange">Экспертный разбор · без обязательств</span>
            </div>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-[0.95] text-balance">
              Узнайте, какой потенциал роста есть у вашей <span className="text-orange">компании</span>
            </h2>
            <p className="text-sm text-offwhite/60 mt-6">
              На экспертном разборе мы разберём ваш каталог и покажем, где теряется поисковый спрос.
              После встречи вы получите понятное представление о текущей ситуации и возможностях
              развития без каких-либо обязательств.
            </p>
            <div className="mt-8">
              <div className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 mb-4">На экспертном разборе мы</div>
              <ul className="space-y-3">
                {perks.map((p) => (
                  <li key={p} className="flex items-center gap-3 text-sm text-offwhite/85">
                    <span className="w-5 h-5 grid place-items-center bg-orange/15 ring-1 ring-orange/40 text-orange text-xs shrink-0">✓</span>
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
          <Link to="/seo" className="hover:text-orange transition-colors">Поисковая оптимизация (SEO)</Link>
          <span className="text-offwhite/30">/</span>
          <span className="text-offwhite/80">Поисковая оптимизация (SEO) для производителей сельскохозяйственной техники и запчастей</span>
        </nav>
        <button type="button" onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-offwhite/70 hover:text-orange transition-colors border-l border-white/10 pl-3 md:pl-4">
          <span aria-hidden>←</span> Назад
        </button>
      </div>
    </div>
  );
}

/* ============ Page ============ */
export default function SeoAgroMachineryPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
    const prevTitle = document.title;
    document.title = "Поисковая оптимизация (SEO) для производителей сельскохозяйственной техники и запчастей | Re:активно";
    const meta = document.querySelector('meta[name="description"]');
    const prevDesc = meta?.getAttribute("content") ?? null;
    if (meta) {
      meta.setAttribute(
        "content",
        "Прогнозируемый канал заказов для производителей и поставщиков сельхоззапчастей: структура каталога, поисковый спрос, KPI и дорожная карта роста.",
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
