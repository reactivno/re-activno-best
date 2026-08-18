import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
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
    <div ref={ref} className={`reveal ${shown ? "reveal-in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/* ============ Section shell ============ */
function Section({ id, tag, title, children }: { id: string; tag: string; title: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="py-24 md:py-36 px-4 md:px-6 bg-navy">
      <div className="max-w-[1600px] mx-auto">
        <Reveal>
          <div className="mb-14 md:mb-20">
            <span className="inline-flex items-center gap-2 text-[11px] md:text-xs font-mono uppercase tracking-[0.25em] text-orange mb-6">
              <span className="w-4 h-px bg-orange" aria-hidden="true" />
              {tag}
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter leading-[0.98] max-w-[28ch] text-balance">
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
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-offwhite/40">— ИМПОРТ</span>
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-orange">· SEO</span>
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-offwhite/40">· МАРШРУТЫ</span>
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-offwhite/40">· АНАЛИТИКА</span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <Reveal delay={80}>
              <h1 className="text-[1.9rem] sm:text-[2.25rem] md:text-5xl lg:text-[3.4rem] font-bold uppercase leading-[1.06] tracking-tight text-balance">
                Строим прогнозируемый канал привлечения заявок для компаний по{" "}
                <span className="text-orange">доставке грузов из Китая</span> через поисковый спрос
              </h1>
            </Reveal>
            <Reveal delay={180}>
              <p className="mt-5 md:mt-8 text-sm md:text-base lg:text-lg text-offwhite/60 leading-relaxed max-w-[62ch]">
                До начала проекта рассчитываем потенциал роста, анализируем направления и способы
                доставки, оцениваем поисковый спрос и показываем, сколько целевых обращений может
                приносить органический поиск. Формируем план развития с измеримыми KPI и прозрачной
                дорожной картой.
              </p>
            </Reveal>
            <Reveal delay={280}>
              <div className="mt-8 md:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <a
                  href="#calc-section"
                  className="group inline-flex items-center justify-center gap-3 bg-orange text-white text-sm sm:text-base font-bold px-5 sm:px-8 py-3 sm:py-4 rounded-xl w-full sm:w-auto hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(255,107,26,0.35)] shadow-[0_4px_20px_rgba(255,107,26,0.3)] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-orange"
                >
                  Рассчитать потенциал проекта
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </a>
                <span className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 text-center sm:text-left">
                  Без обязательств · 3 минуты
                </span>
              </div>
            </Reveal>
            <Reveal delay={340}>
              <RouteSchematic />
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

function RouteSchematic() {
  const nodes = ["Китай", "Консолидация", "Маршрут", "Таможня", "Россия"];
  return (
    <div className="mt-10 md:mt-14 bg-surface/60 ring-1 ring-white/10 rounded-xl p-4 md:p-5">
      <div className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 mb-4">
        Схема маршрута · Китай → Россия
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
    { l: "Количество направлений и услуг", unit: "фиксируем по вашему бизнесу", spark: [3, 4, 5, 6, 7, 8, 9, 10], color: "rgba(245,247,250,0.4)" },
    { l: "Потерянные поисковые запросы", unit: "не охвачены сайтом", spark: [10, 9, 8, 7, 6, 5, 4, 3], color: "#FF6B1A" },
    { l: "Охват способов доставки", unit: "авто · ж/д · море · авиа", spark: [1, 2, 3, 4, 5, 6, 7, 8], color: "rgba(245,247,250,0.4)" },
    { l: "Потенциал роста заявок", unit: "прогноз по кластерам спроса", spark: [1, 2, 3, 4, 5, 6, 8, 10], color: "#FF6B1A" },
    { l: "KPI проекта", unit: "измеримые показатели", spark: [1, 2, 3, 5, 7, 10, 14, 18], color: "#FF6B1A", accent: true },
  ];

  return (
    <div className="bg-surface ring-1 ring-white/10 rounded-md p-4 md:p-5 shadow-2xl shadow-black/40">
      <div className="flex items-center justify-between mb-4 md:mb-5">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 bg-orange rounded-full animate-pulse" />
          <span className="text-[10px] font-mono uppercase tracking-widest text-offwhite/50">
            Проект · Доставка грузов из Китая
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
    { code: "01", title: "Карго-компании", desc: "Привлекают предпринимателей на выкуп, консолидацию и доставку сборных грузов." },
    { code: "02", title: "Транспортно-логистические компании", desc: "Развивают продажи комплексной и мультимодальной доставки." },
    { code: "03", title: "Международные экспедиторы", desc: "Получают заявки по конкретным маршрутам, способам перевозки и типам грузов." },
    { code: "04", title: "Таможенные представители", desc: "Привлекают клиентов на оформление, сертификацию и сопровождение импорта." },
    { code: "05", title: "Сорсинговые компании", desc: "Развивают услуги поиска поставщиков, проверки, выкупа и контроля производства." },
    { code: "06", title: "Складские и фулфилмент-операторы", desc: "Привлекают клиентов на консолидацию, маркировку, хранение и обработку грузов." },
  ];
  return (
    <Section
      id="Сегменты"
      tag="Для кого"
      title="Этот продукт разработан специально для компаний, которые организуют доставку и сопровождение грузов из Китая"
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
      <Reveal delay={160}>
        <div className="mt-10">
          <a
            href="#calc-section"
            className="inline-flex items-center gap-2 bg-orange text-white font-bold text-sm px-6 py-3.5 rounded-xl hover:-translate-y-0.5 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-orange"
          >
            Найти свой сегмент <span aria-hidden>→</span>
          </a>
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
      title="Большинство компаний по доставке грузов из Китая продолжают терять поисковый спрос"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Reveal className="lg:col-span-6">
          <div className="bg-surface ring-1 ring-white/10 p-6 md:p-8 h-full">
            <p className="text-base md:text-lg text-offwhite/75 leading-relaxed">
              Компании развивают отделы продаж, работают с рекомендациями и партнерами, инвестируют
              в контекстную рекламу и добавляют новые направления. Но при этом тысячи потенциальных
              клиентов ежедневно не находят их в поиске.
            </p>
            <p className="mt-5 text-base md:text-lg text-offwhite/75 leading-relaxed">
              Основная причина — сайт не работает как система привлечения заявок. Одна общая страница
              «Доставка из Китая» не охватывает спрос по способам перевозки, маршрутам, типам грузов,
              городам, срокам и дополнительным услугам.
            </p>
            <ul className="mt-8 space-y-3">
              {["Рост стоимости рекламы", "Потеря органического спроса", "Недополученные заявки"].map((t) => (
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
              <span className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40">Сравнительная динамика</span>
              <span className="text-[10px] font-mono uppercase tracking-widest text-orange">СХЕМА</span>
            </div>
            <DivergenceChart />
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="flex items-center gap-2 text-offwhite/70">
                <span className="w-3 h-0.5 bg-destructive shrink-0" /> Рост рекламных расходов
              </div>
              <div className="flex items-center gap-2 text-offwhite/70">
                <span className="w-3 h-0.5 bg-offwhite/40 shrink-0" /> Количество заявок из поиска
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
    "Сайт предлагает доставку из Китая, но заявок из органического поиска почти нет.",
    "Под все способы доставки и направления используется одна общая страница.",
    "Большая часть новых клиентов приходит через рекламу, рекомендации или холодные продажи.",
    "Приходят нецелевые обращения: частные посылки, слишком маленький объем или неподходящий тип груза.",
    "Компания добавляет новые маршруты и услуги, но органический трафик практически не растет.",
    "Стоимость контекстной рекламы увеличивается, а прогнозируемого канала заявок из поиска нет.",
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
              Большинство компаний теряют спрос не потому, что клиенты не ищут доставку из Китая,
              а потому, что сайт не отвечает на конкретные сценарии поиска.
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
  const usual = ["Обычный сайт", "Услуги", "Доставка из Китая", "Общая форма заявки"];
  const client = ["Задача клиента", "Маршрут / способ доставки", "Страница под конкретный сценарий", "Расчет и заявка"];
  const facts = [
    "откуда и куда нужно доставить груз;",
    "какой это товар;",
    "вес и объем партии;",
    "предпочтительный способ перевозки;",
    "нужны ли выкуп, консолидация, сертификация и таможенное оформление.",
  ];
  return (
    <Section
      id="Почему"
      tag="Почему так происходит"
      title="Клиент ищет не логистическую компанию. Он ищет способ доставить конкретный груз на понятных условиях."
    >
      <Reveal>
        <div className="max-w-4xl">
          <p className="text-base md:text-lg text-offwhite/75 leading-relaxed">
            Когда компании нужно привезти товар из Китая, решение начинается с конкретной задачи. Клиент знает:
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
            Если сайт не помогает быстро найти страницу под этот сценарий и понять условия работы,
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
              Пользователь должен самостоятельно разбираться, подходит ли ему компания.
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
            <div className="text-[10px] font-mono uppercase tracking-widest text-orange mb-6">Как ищет клиент</div>
            <div className="space-y-3">
              {client.map((t, i) => (
                <div key={t}>
                  <div className="bg-navy ring-1 ring-orange/30 px-4 py-3 text-sm">{t}</div>
                  {i < client.length - 1 && <div className="text-center text-orange/60 my-1">↓</div>}
                </div>
              ))}
            </div>
            <div className="mt-6 text-xs text-offwhite/50 italic">
              Пользователь сразу попадает на страницу, которая отвечает на его задачу.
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
    { t: "Анализ отрасли и бизнеса", d: "Изучаем направления, способы доставки, типы грузов, экономику, конкурентов и поисковый спрос." },
    { t: "Проектирование структуры", d: "Формируем архитектуру страниц в соответствии с тем, как клиенты ищут доставку." },
    { t: "Развитие посадочных страниц", d: "Создаем страницы под способы перевозки, маршруты, типы грузов и дополнительные услуги." },
    { t: "Масштабирование поискового спроса", d: "Охватываем новые регионы, направления и сценарии импорта без дублирования страниц." },
    { t: "Рост количества заявок", d: "Измеряем результат не только позициями и трафиком, а количеством целевых обращений." },
  ];
  return (
    <Section
      id="Решение"
      tag="Как мы решаем эту задачу"
      title="Мы превращаем сайт компании по доставке грузов из Китая в систему получения заявок"
    >
      <Reveal>
        <p className="max-w-4xl text-base md:text-lg text-offwhite/75 leading-relaxed mb-10">
          Мы начинаем не с продвижения отдельных страниц. Мы начинаем с анализа того, какие услуги
          и направления приносят компании прибыль, как клиенты ищут доставку и где сайт теряет
          потенциальные обращения. После этого строим систему, которая масштабируется вместе
          с географией и набором услуг.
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
        <p className="mt-8 max-w-3xl text-base md:text-lg font-bold text-orange leading-snug">
          Мы строим систему, которая развивается вместе с направлениями компании и становится
          долгосрочным источником новых заявок.
        </p>
      </Reveal>
    </Section>
  );
}

/* ============ 7. Pre-project forecast ============ */
function PreProjectForecast() {
  const cards = [
    { t: "Потенциал поискового спроса", d: "Определяем объем целевых запросов, который еще не охвачен сайтом." },
    { t: "Потенциал роста заявок", d: "Оцениваем, как рост поискового охвата может повлиять на количество обращений." },
    { t: "Приоритетные направления развития", d: "Показываем способы доставки, маршруты и услуги с наибольшим потенциалом." },
    { t: "План работ и KPI", d: "Формируем дорожную карту проекта с понятными этапами и измеримыми показателями." },
  ];
  return (
    <Section
      id="Прогноз"
      tag="Перед началом проекта"
      title="Перед стартом проекта мы рассчитываем потенциал роста именно для вашей компании"
    >
      <Reveal>
        <p className="max-w-4xl text-base md:text-lg text-offwhite/75 leading-relaxed mb-10">
          Мы изучаем текущий сайт, направления и способы доставки, конкурентов, поисковый спрос
          и данные аналитики, чтобы определить реальные точки роста. До начала работ вы получаете
          предварительный прогноз и понимаете, за счет каких страниц и кластеров спроса можно
          увеличить количество заявок.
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
                <span className="text-offwhite/50">График потенциального роста</span>
                <span className="text-orange font-mono">по кластерам</span>
              </div>
              <div className="flex justify-between gap-3 border-b border-white/5 pb-2">
                <span className="text-offwhite/50">KPI проекта</span>
                <span className="font-mono text-offwhite/80">фиксируем на старте</span>
              </div>
              <div className="flex justify-between gap-3 border-b border-white/5 pb-2">
                <span className="text-offwhite/50">Точки роста</span>
                <span className="font-mono text-offwhite/80">по вашему сайту</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-offwhite/50">Статус анализа</span>
                <span className="text-orange font-mono">персональный расчет</span>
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
        <linearGradient id="chinaMfg" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#FF6B1A" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#FF6B1A" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon fill="url(#chinaMfg)" points={`0,${h} ${points} ${w},${h}`} />
      <polyline fill="none" stroke="#FF6B1A" strokeWidth="0.8" points={points} />
    </svg>
  );
}

/* ============ 8. Calculator ============ */
const CHINA_REGIONS = [
  "Россия",
  "Москва и область",
  "Санкт-Петербург и область",
  "Приморский край",
  "Новосибирская область",
  "Свердловская область",
  "Краснодарский край",
  "Республика Татарстан",
  "Иркутская область",
  "Забайкальский край",
];

const COMPANY_TYPES = [
  "Карго-компания",
  "Транспортно-логистическая компания",
  "Экспедитор",
  "Таможенный представитель",
  "Сорсинговая компания",
];

const DELIVERY_METHODS = ["Автомобильная", "Железнодорожная", "Морская", "Авиа", "Мультимодальная"];

const PAGE_RANGES = ["1–5", "6–20", "21–50", "Более 50"];

type CalcResultData = {
  region: string;
  companyType: string;
  methods: string[];
  uncovered: string[];
  pages: string;
  traffic: number;
};

function Calculator() {
  const [region, setRegion] = useState(CHINA_REGIONS[0]);
  const [companyType, setCompanyType] = useState(COMPANY_TYPES[0]);
  const [methods, setMethods] = useState<string[]>([]);
  const [methodsOpen, setMethodsOpen] = useState(false);
  const methodsRef = useRef<HTMLDivElement | null>(null);
  const [pages, setPages] = useState(PAGE_RANGES[0]);
  const [traffic, setTraffic] = useState<string>("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<CalcResultData | null>(null);

  useEffect(() => {
    if (!methodsOpen) return;
    const onDown = (e: MouseEvent) => {
      if (methodsRef.current && !methodsRef.current.contains(e.target as Node)) setMethodsOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMethodsOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [methodsOpen]);

  const allSelected = methods.length === DELIVERY_METHODS.length;
  const triggerText =
    methods.length === 0
      ? "Выберите способы доставки"
      : allSelected
        ? "Все способы доставки"
        : methods.length === 1
          ? methods[0]
          : `${methods[0]} +${methods.length - 1}`;

  function handleCalculate() {
    setResult(null);
    if (methods.length === 0) {
      setErrorMsg("Выберите хотя бы один способ доставки.");
      setStatus("error");
      return;
    }
    const trafficValue = traffic.trim() === "" ? NaN : Number(traffic);
    if (!Number.isFinite(trafficValue) || trafficValue < 0) {
      setErrorMsg("Укажите корректное значение текущего органического трафика.");
      setStatus("error");
      return;
    }
    setErrorMsg(null);
    setStatus("loading");
    window.setTimeout(() => {
      setResult({
        region,
        companyType,
        methods,
        uncovered: DELIVERY_METHODS.filter((m) => !methods.includes(m)),
        pages,
        traffic: trafficValue,
      });
      setStatus("success");
    }, 500);
  }

  const isPlaceholder = status !== "success" || !result;

  const demandText = useMemo(() => {
    if (!result) return "—";
    return `Оцениваем объем коммерческих запросов по нише «${result.companyType.toLowerCase()}» в регионе «${result.region}» и по выбранным способам доставки.`;
  }, [result]);

  const uncoveredText = useMemo(() => {
    if (!result) return "—";
    if (result.uncovered.length === 0) {
      return `Выбраны все способы доставки. Проверим маршруты, типы грузов и дополнительные услуги, под которые еще нет отдельных страниц (сейчас на сайте ${result.pages} посадочных страниц).`;
    }
    return `Не охвачены способы доставки: ${result.uncovered.join(", ").toLowerCase()}. Дополнительно проверим маршруты, типы грузов и услуги, под которые нет отдельных страниц (сейчас ${result.pages} посадочных страниц).`;
  }, [result]);

  const priorityText = useMemo(() => {
    if (!result) return "—";
    return `Кластеры, которые могут дать дополнительный целевой спрос: ${result.methods.join(", ").toLowerCase()}, а также маршруты, типы грузов и сопутствующие услуги.`;
  }, [result]);

  return (
    <Section id="calc-section" tag="Калькулятор потенциала" title="Рассчитайте потенциал роста для вашей компании">
      <Reveal>
        <p className="max-w-3xl text-sm md:text-base text-offwhite/60 mb-10 leading-relaxed">
          Ответьте на несколько вопросов, и мы подготовим предварительную оценку потенциала проекта.
          Расчет поможет понять, какие возможности для роста уже существуют и на что обратить
          внимание в первую очередь.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <Reveal className="lg:col-span-4">
          <div className="bg-surface ring-1 ring-white/10 p-6 md:p-8 space-y-6 h-full">
            <div>
              <label htmlFor="china-region" className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 block mb-3">
                Регион продвижения
              </label>
              <select
                id="china-region"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full bg-navy ring-1 ring-white/10 px-4 py-3 text-sm focus:ring-orange outline-none"
              >
                {CHINA_REGIONS.map((r) => (<option key={r} value={r}>{r}</option>))}
              </select>
            </div>

            <div>
              <label htmlFor="china-company" className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 block mb-3">
                Тип компании
              </label>
              <select
                id="china-company"
                value={companyType}
                onChange={(e) => setCompanyType(e.target.value)}
                className="w-full bg-navy ring-1 ring-white/10 px-4 py-3 text-sm focus:ring-orange outline-none"
              >
                {COMPANY_TYPES.map((t) => (<option key={t} value={t}>{t}</option>))}
              </select>
            </div>

            <div className="relative" ref={methodsRef}>
              <span className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 block mb-3">Способы доставки</span>
              <button
                type="button"
                onClick={() => setMethodsOpen((v) => !v)}
                aria-haspopup="listbox"
                aria-expanded={methodsOpen}
                className={`w-full flex items-center justify-between gap-3 bg-navy ring-1 ring-white/10 px-4 py-3 text-sm text-left outline-none transition-colors focus-visible:ring-orange ${methodsOpen ? "ring-orange" : ""}`}
              >
                <span className={`truncate ${methods.length === 0 ? "text-offwhite/40" : "text-offwhite"}`}>{triggerText}</span>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className={`shrink-0 transition-transform ${methodsOpen ? "rotate-180" : ""}`} aria-hidden="true">
                  <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              {methodsOpen && (
                <div role="listbox" aria-multiselectable="true" className="absolute z-20 mt-2 w-full max-h-72 overflow-auto bg-navy ring-1 ring-white/10 shadow-xl">
                  <button
                    type="button"
                    role="option"
                    aria-selected={allSelected}
                    onClick={() => setMethods(allSelected ? [] : [...DELIVERY_METHODS])}
                    className={`w-full flex items-center gap-3 py-3 px-3 text-xs text-left border-b border-white/10 transition-colors hover:bg-white/5 ${allSelected ? "text-orange" : "text-offwhite"}`}
                  >
                    <span className={`inline-flex items-center justify-center w-[14px] h-[14px] ring-1 ${allSelected ? "bg-orange ring-orange text-navy" : "ring-white/30 text-transparent"}`}>
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                        <path d="M2 5.2L4 7.2L8 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span className="font-medium uppercase tracking-wider">Все</span>
                  </button>
                  {DELIVERY_METHODS.map((m) => {
                    const active = methods.includes(m);
                    return (
                      <button
                        key={m}
                        type="button"
                        role="option"
                        aria-selected={active}
                        onClick={() => setMethods((prev) => (prev.includes(m) ? prev.filter((x) => x !== m) : [...prev, m]))}
                        className={`w-full flex items-center gap-3 py-3 px-3 text-xs text-left leading-tight transition-colors hover:bg-white/5 ${active ? "text-offwhite" : "text-offwhite/70"}`}
                      >
                        <span className={`inline-flex items-center justify-center w-[14px] h-[14px] shrink-0 ring-1 ${active ? "bg-orange ring-orange text-navy" : "ring-white/30 text-transparent"}`}>
                          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                            <path d="M2 5.2L4 7.2L8 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                        <span>{m}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div>
              <label htmlFor="china-pages" className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 block mb-3">
                Количество существующих посадочных страниц
              </label>
              <select
                id="china-pages"
                value={pages}
                onChange={(e) => setPages(e.target.value)}
                className="w-full bg-navy ring-1 ring-white/10 px-4 py-3 text-sm focus:ring-orange outline-none"
              >
                {PAGE_RANGES.map((p) => (<option key={p} value={p}>{p}</option>))}
              </select>
            </div>

            <div>
              <label htmlFor="china-traffic" className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 block mb-3">
                Текущий органический трафик, визитов / мес
              </label>
              <input
                id="china-traffic"
                type="number"
                min={0}
                inputMode="numeric"
                value={traffic}
                onChange={(e) => setTraffic(e.target.value)}
                placeholder="Например, 1200"
                className="w-full bg-navy ring-1 ring-white/10 px-4 py-3 text-sm focus:ring-orange outline-none placeholder:text-offwhite/30"
              />
            </div>

            <button
              type="button"
              onClick={handleCalculate}
              disabled={status === "loading"}
              className="w-full bg-orange text-navy font-medium tracking-tight py-4 px-6 hover:bg-orange/90 transition-colors disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-orange"
            >
              {status === "loading" ? "Считаем…" : "Получить предварительный расчет"}
            </button>

            {status === "error" && errorMsg && (
              <div className="text-xs text-orange bg-orange/10 ring-1 ring-orange/30 px-3 py-2">{errorMsg}</div>
            )}

            <Bitrix24Button className="w-full inline-flex items-center justify-center gap-2 bg-transparent ring-1 ring-orange/40 text-orange font-medium tracking-tight py-3.5 px-6 hover:bg-orange/10 transition-colors">
              Записаться на экспертный разбор <span aria-hidden>→</span>
            </Bitrix24Button>
          </div>
        </Reveal>

        <div className="lg:col-span-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 ring-1 ring-white/10">
            <CalcCard label="Потенциал поискового спроса" text={isPlaceholder ? "—" : demandText} placeholderHint="Оценка объема коммерческих запросов по нише и направлениям." />
            <CalcCard label="Неохваченные сценарии" text={isPlaceholder ? "—" : uncoveredText} placeholderHint="Способы доставки, маршруты и услуги, под которые нет отдельных страниц." />
            <CalcCard label="Приоритетные направления" text={isPlaceholder ? "—" : priorityText} placeholderHint="Кластеры, которые могут дать дополнительный целевой спрос." />
            <CalcCard
              label="Следующий шаг"
              accent
              text={isPlaceholder ? "—" : "Получить экспертный разбор с детальным анализом: проверим сайт, спрос и точки роста вручную."}
              placeholderHint="Получить экспертный разбор с детальным анализом."
            />
          </div>

          <div className="bg-surface ring-1 ring-white/10 p-6">
            <div className="flex items-center justify-between gap-3 mb-4">
              <span className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40">Потенциал роста · схема</span>
              <span className="text-[10px] font-mono uppercase tracking-widest text-orange">
                {status === "success" ? "расчет обновлен" : "ожидает данных"}
              </span>
            </div>
            <MiniForecast />
            <p className="mt-4 text-xs text-offwhite/50 leading-relaxed">
              Схема показывает характер роста поискового охвата при последовательном развитии
              структуры сайта. Точные показатели рассчитываются на экспертном разборе по данным
              вашего проекта.
            </p>
          </div>

          {status === "idle" && (
            <div className="bg-surface ring-1 ring-white/10 p-6 text-sm text-offwhite/60">
              Выберите регион, тип компании и способы доставки, укажите количество посадочных страниц
              и текущий органический трафик — результат появится сразу, без перезагрузки страницы.
            </div>
          )}
        </div>
      </div>

      <CalculatorLeadCTA />
    </Section>
  );
}

function CalcCard({ label, text, placeholderHint, accent }: { label: string; text: string; placeholderHint: string; accent?: boolean }) {
  const isEmpty = text === "—";
  return (
    <div className={`bg-navy p-6 relative overflow-hidden h-full ${accent ? "ring-1 ring-orange/40" : ""}`}>
      {accent && <div className="absolute top-0 left-0 right-0 h-0.5 bg-orange" />}
      <div className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 mb-4">{label}</div>
      <p className={`text-sm leading-relaxed ${accent ? "text-orange" : "text-offwhite/85"}`}>
        {isEmpty ? placeholderHint : text}
      </p>
      {isEmpty && (
        <div className="text-[10px] uppercase tracking-widest text-offwhite/30 mt-3">Заполните форму слева</div>
      )}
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
              <p className="mt-4 text-sm md:text-base text-offwhite/60 max-w-[60ch]">
                На экспертном разборе учтем направления, способы доставки, текущий сайт и конкурентов.
              </p>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <Bitrix24Button className="w-full lg:w-auto inline-flex items-center justify-center gap-2 bg-orange hover:bg-orange/90 text-white font-semibold text-sm sm:text-base md:text-lg px-4 sm:px-6 md:px-8 py-3.5 sm:py-4 md:py-5 rounded-lg transition-all shadow-lg shadow-orange/20 hover:shadow-orange/40 hover:-translate-y-0.5 text-center leading-tight">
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
    { t: "Экспертная диагностика", d: "Изучаем бизнес, направления, способы доставки, текущий сайт и поисковый спрос." },
    { t: "Стратегия развития", d: "Определяем точки роста, формируем дорожную карту и расставляем приоритеты." },
    { t: "Развитие структуры сайта", d: "Проектируем страницы под маршруты, способы доставки, типы грузов и услуги." },
    { t: "Развитие контента", d: "Создаем экспертные и коммерческие материалы, которые помогают принять решение." },
    { t: "Рост поисковой видимости", d: "Расширяем охват по целевым коммерческим запросам." },
    { t: "Рост количества заявок", d: "Оцениваем результат по обращениям и качеству лидов, а не только по позициям." },
  ];
  return (
    <Section id="Этапы" tag="Из чего состоит работа" title="Пошаговая работа над ростом количества заявок">
      <Reveal>
        <p className="max-w-3xl text-base md:text-lg text-offwhite/75 leading-relaxed mb-10">
          Мы не начинаем с продвижения одной общей страницы. Мы последовательно выстраиваем систему,
          которая позволяет сайту охватывать больше целевых сценариев и масштабироваться вместе
          с бизнесом.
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
        <p className="mt-10 max-w-3xl text-sm md:text-base text-orange leading-relaxed">
          Каждый следующий этап усиливает предыдущий и постепенно превращает сайт в стабильный канал
          привлечения новых заявок.
        </p>
      </Reveal>
    </Section>
  );
}

/* ============ 10. Benefits ============ */
function Benefits() {
  const cards = [
    { t: "Рост количества заявок", d: "Сайт привлекает больше целевых обращений по способам доставки, маршрутам и услугам." },
    { t: "Масштабируемая структура", d: "Каждое новое направление или услуга становится дополнительной точкой входа." },
    { t: "Снижение зависимости от рекламы", d: "Органический поиск становится стабильным источником обращений." },
    { t: "Рост доверия", d: "Понятный процесс, экспертный контент и доказательства помогают быстрее принять решение." },
    { t: "Долгосрочный результат", d: "Созданная структура продолжает работать при расширении географии и услуг." },
    { t: "Основа для дальнейшего роста", d: "Посадочные страницы усиливают контекстную рекламу, продажи и контент-маркетинг." },
  ];
  return (
    <Section id="Результат" tag="Что получит бизнес" title="Вы получаете не SEO, а работающий канал привлечения заявок">
      <Reveal>
        <p className="max-w-3xl text-base md:text-lg text-offwhite/75 leading-relaxed mb-10">
          Мы помогаем превратить сайт компании по доставке грузов из Китая в цифровую систему продаж,
          которая развивается вместе с географией и набором услуг и регулярно привлекает новых
          клиентов из поиска.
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

/* ============ 11. Cases ============ */
function Cases() {
  const cases = [
    {
      tag: "Портфолио",
      name: "Карго-Групп",
      note: "Проект компании по доставке грузов из Китая, представленный в портфолио Re:активно.",
      before: ["Место для подтвержденного описания исходной ситуации.", "Место для данных по сайту, каналам и заявкам до начала проекта."],
      done: [
        "Спроектировали структуру сайта под ключевые услуги и сценарии клиента.",
        "Подготовили отраслевую упаковку и понятные точки обращения.",
        "Заложили техническую основу для дальнейшего SEO-развития.",
      ],
      result: "Подтвержденные показатели будут добавлены после согласования с командой Re:активно.",
      link: "/cases",
    },
    {
      tag: "NDA",
      name: "Кейс 2",
      note: "Место под будущий отраслевой кейс. Структура карточки сохраняется.",
      before: ["Место для подтвержденного описания исходной ситуации.", "Место для данных по сайту, каналам и заявкам до начала проекта."],
      done: ["Место для описания выполненных работ."],
      result: "Показатели будут добавлены после согласования.",
      link: null,
    },
    {
      tag: "NDA",
      name: "Кейс 3",
      note: "Место под будущий отраслевой кейс. Структура карточки сохраняется.",
      before: ["Место для подтвержденного описания исходной ситуации.", "Место для данных по сайту, каналам и заявкам до начала проекта."],
      done: ["Место для описания выполненных работ."],
      result: "Показатели будут добавлены после согласования.",
      link: null,
    },
  ];
  return (
    <Section id="Кейсы" tag="Кейсы" title="Этот подход уже работает">
      <Reveal>
        <p className="max-w-3xl text-base md:text-lg text-offwhite/75 leading-relaxed mb-10">
          Мы применяем системный подход в проектах со сложным B2B-спросом, длинным циклом сделки
          и большим количеством сценариев поиска.
        </p>
      </Reveal>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {cases.map((c, i) => (
          <Reveal key={c.name} delay={i * 120}>
            <div className="bg-surface ring-1 ring-white/10 p-6 md:p-8 flex flex-col justify-between h-full hover:ring-orange/40 transition-all duration-300 hover:-translate-y-1">
              <div>
                <div className="inline-block px-2 py-1 bg-orange/10 text-orange text-[10px] font-mono uppercase tracking-widest mb-6">{c.tag}</div>
                <h3 className="text-xl md:text-2xl font-bold uppercase tracking-tighter mb-3">{c.name}</h3>
                <p className="text-sm text-offwhite/60 leading-relaxed mb-6">{c.note}</p>
                <div className="space-y-5 border-t border-white/10 pt-6">
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 mb-2">Было</div>
                    <ul className="space-y-1.5">
                      {c.before.map((b) => (
                        <li key={b} className="text-sm text-offwhite/60 leading-relaxed">{b}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 mb-2">Что сделали</div>
                    <ul className="space-y-1.5">
                      {c.done.map((d) => (
                        <li key={d} className="text-sm text-offwhite/75 leading-relaxed flex gap-2">
                          <span className="text-orange shrink-0">→</span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-orange mb-2">Результат</div>
                    <p className="text-sm text-offwhite/70 leading-relaxed">{c.result}</p>
                  </div>
                </div>
              </div>
              <div className="mt-8">
                {c.link ? (
                  <Link to={c.link} className="btn-orange w-full justify-center">Подробнее о кейсе →</Link>
                ) : (
                  <span className="inline-flex w-full justify-center items-center text-[10px] font-mono uppercase tracking-widest text-offwhite/40 ring-1 ring-white/10 py-3">
                    Кейс под NDA
                  </span>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ============ 12. Why Reactivno ============ */
function WhyReactivno() {
  const rows = [
    ["Продвигает сайт", "Развивает цифровую систему продаж"],
    ["Работает с отдельными страницами", "Проектирует структуру под все приоритетные сценарии"],
    ["Оценивает позиции", "Оценивает количество заявок и потенциал роста"],
    ["Выполняет стандартный аудит", "Анализирует бизнес, услуги, маршруты и поисковый спрос"],
    ["Реагирует на текущие задачи", "Формирует стратегию развития сайта на годы вперед"],
  ];
  return (
    <Section id="ПочемуМы" tag="Почему выбирают Re:активно" title="Почему компании по доставке грузов из Китая выбирают Re:активно">
      <Reveal>
        <p className="max-w-3xl text-base md:text-lg text-offwhite/75 leading-relaxed mb-10">
          Большинство агентств начинают работу с подбора ключевых слов и технических рекомендаций.
          Мы начинаем с понимания услуг, экономики, направлений доставки и того, как клиент выбирает
          логистического партнера.
        </p>
      </Reveal>
      <div className="ring-1 ring-white/10 overflow-hidden">
        <div className="grid grid-cols-2 bg-navy-deep/60">
          <div className="p-4 md:p-6 text-[10px] md:text-xs font-mono uppercase tracking-widest text-offwhite/40 border-r border-white/10">
            Обычное SEO-агентство
          </div>
          <div className="p-4 md:p-6 text-[10px] md:text-xs font-mono uppercase tracking-widest text-orange bg-orange/5">
            Re:активно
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
        <blockquote className="mt-10 bg-surface ring-1 ring-orange/30 p-6 md:p-10 max-w-4xl">
          <p className="text-lg md:text-2xl font-bold uppercase tracking-tight leading-snug text-balance">
            «Мы не начинаем работу с обещаний. Мы начинаем ее с понимания вашего бизнеса и расчета
            потенциала роста.»
          </p>
        </blockquote>
      </Reveal>
    </Section>
  );
}

/* ============ 13. Team ============ */
function Team() {
  const members = [
    { name: "Анастасия", role: "Стратегия · Руководитель SEO-отдела", desc: "Выстраивает стратегию поискового продвижения так, чтобы SEO приносило прибыль, а не просто трафик.", photo: anastasiyaPhoto },
    { name: "Елена-Лилиана", role: "Проектный менеджер", desc: "Координирует команду и следит за тем, чтобы проект двигался по плану и по срокам.", photo: elenaPhoto },
    { name: "Антон", role: "SEO · Тим лид", desc: "Работает с техническим и коммерческим SEO, выстраивает семантику и управляет ростом видимости.", photo: antonPhoto },
    { name: "Ярослав", role: "Разработка · Lead Веб-разработчик", desc: "Обеспечивает скорость, безопасность, техническую устойчивость и готовность сайта к масштабированию.", photo: yaroslavPhoto },
  ];
  const flow = ["Стратегия", "Проектный менеджер", "SEO", "Разработка", "Контент", "Аналитика", "Рост количества заявок"];
  return (
    <Section id="Команда" tag="Команда" title="Над вашим проектом работает единая команда">
      <Reveal>
        <p className="max-w-3xl text-base md:text-lg text-offwhite/75 leading-relaxed mb-10">
          Рост количества заявок невозможен усилиями одного специалиста. Каждый проект сопровождает
          команда экспертов, объединенных общей стратегией развития.
        </p>
      </Reveal>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {members.map((m, i) => (
            <Reveal key={m.name} delay={i * 80}>
              <article className="group bg-surface ring-1 ring-white/10 rounded-2xl overflow-hidden hover:ring-orange/40 transition-colors h-full flex flex-col">
                <div className="relative aspect-[3/4] overflow-hidden bg-navy-deep">
                  <img src={m.photo} alt={m.name} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500" />
                </div>
                <div className="p-5 flex flex-col gap-2">
                  <h3 className="text-lg font-bold tracking-tight">{m.name}</h3>
                  <div className="text-[11px] font-mono uppercase tracking-widest text-orange">{m.role}</div>
                  <p className="text-sm text-offwhite/60 leading-relaxed mt-1">{m.desc}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="lg:col-span-4" delay={120}>
          <div className="bg-surface ring-1 ring-white/10 p-6 md:p-8 h-full">
            <div className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 mb-6">Схема работы команды</div>
            <ol className="relative">
              {flow.map((f, i) => (
                <li key={f} className="relative pl-8 pb-5 last:pb-0">
                  {i < flow.length - 1 && <span className="absolute left-[7px] top-4 bottom-0 w-px bg-orange/30" aria-hidden />}
                  <span className={`absolute left-0 top-1.5 w-[15px] h-[15px] rounded-full ring-1 ${i === flow.length - 1 ? "bg-orange ring-orange" : "bg-navy ring-orange/50"}`} aria-hidden />
                  <span className={`text-sm ${i === flow.length - 1 ? "text-orange font-bold" : "text-offwhite/80"}`}>{f}</span>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/* ============ 14. FAQ ============ */
function FAQ() {
  const items = [
    {
      q: "Когда мы увидим первые результаты?",
      a: "Первые изменения становятся заметны после реализации базовых технических и структурных улучшений. Основной эффект достигается постепенно, по мере расширения структуры и роста поисковой видимости. Перед стартом формируем реалистичную дорожную карту.",
    },
    {
      q: "Можно ли работать с существующим сайтом?",
      a: "Да. Перед началом работ оцениваем техническое состояние, текущую структуру и ограничения платформы. Если сайт позволяет масштабироваться — развиваем его. Если нет — предлагаем варианты решения.",
    },
    {
      q: "Нужно ли создавать отдельную страницу под каждый маршрут?",
      a: "Нет. Страницы создаются только там, где есть самостоятельный поисковый спрос, отдельное предложение и достаточное содержание. Массовая генерация дублей не используется.",
    },
    {
      q: "Можно ли продвигать разные способы доставки одновременно?",
      a: "Да. Автомобильная, железнодорожная, морская, авиа- и мультимодальная доставка могут развиваться как отдельные направления, если они соответствуют бизнесу и поисковому спросу.",
    },
    {
      q: "Какие показатели используются для оценки результата?",
      a: "Рост целевых запросов и поисковой видимости, органический трафик, количество и качество обращений, конверсия страниц и развитие структуры сайта.",
    },
    {
      q: "Что потребуется от нашей компании?",
      a: "Информация об услугах, направлениях, типах грузов, ограничениях и особенностях продаж, а также доступы к сайту и аналитике. Основную аналитическую и проектную работу команда Re:активно берет на себя.",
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
                  <div className="flex items-center gap-4 md:gap-6">
                    <span className="text-[10px] font-mono text-orange tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-sm md:text-base font-bold uppercase tracking-tight">{it.q}</span>
                  </div>
                  <span className={`text-orange text-2xl leading-none transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>+</span>
                </button>
                <div className="overflow-hidden transition-[grid-template-rows] duration-500 ease-out grid" style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}>
                  <div className="overflow-hidden">
                    <div className="px-5 md:px-6 pb-6 md:pl-[74px] text-sm text-offwhite/70 leading-relaxed max-w-[76ch]">{it.a}</div>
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
    "изучим структуру вашего сайта и набор услуг;",
    "покажем, где теряется поисковый спрос;",
    "определим основные точки роста;",
    "оценим потенциал увеличения количества заявок;",
    "подготовим рекомендации по развитию проекта.",
  ];
  return (
    <section id="cta" className="px-4 md:px-6 py-24 bg-navy">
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
              Узнайте, какой потенциал роста есть у вашей <span className="text-orange">компании</span>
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
            <p className="text-sm text-offwhite/60 mt-6 max-w-[52ch]">
              После встречи вы получите понятное представление о текущей ситуации и возможностях
              развития без каких-либо обязательств.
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
          <Link to="/seo" className="hover:text-orange transition-colors">SEO</Link>
          <span className="text-offwhite/30">/</span>
          <span className="text-offwhite/80">SEO для компаний по доставке грузов из Китая</span>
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
export default function SeoChinaDeliveryPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
    const prevTitle = document.title;
    document.title = "SEO для компаний по доставке грузов из Китая | Re:активно";
    const meta = document.querySelector('meta[name="description"]');
    const prevDesc = meta?.getAttribute("content") ?? null;
    if (meta) {
      meta.setAttribute(
        "content",
        "Прогнозируемый канал заявок для компаний по доставке грузов из Китая: расчет потенциала спроса, структура сайта под маршруты и способы доставки, KPI и дорожная карта.",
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
      <SiteFooter />
    </div>
  );
}
