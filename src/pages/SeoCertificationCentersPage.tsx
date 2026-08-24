import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useReveal } from "@/hooks/use-reveal";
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

function scrollToCalc() {
  const el = document.getElementById("calc-section");
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 80;
  window.scrollTo({ top, behavior: "smooth" });
}

/* ============ Section shell ============ */
function Section({ id, tag, title, intro, children }: { id: string; tag: string; title: ReactNode; intro?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="py-10 md:py-16 px-4 md:px-6 bg-navy">
      <div className="max-w-[1600px] mx-auto">
        <Reveal>
          <div className="mb-8 md:mb-12">
            <span className="inline-flex items-center gap-2 text-[11px] md:text-xs font-mono uppercase tracking-[0.25em] text-orange mb-6">
              <span className="w-4 h-px bg-orange" aria-hidden="true" />
              {tag}
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter leading-[0.98]">
              {title}
            </h2>
            {intro && <div className="mt-6 space-y-4 text-base md:text-lg text-offwhite/70 leading-relaxed">{intro}</div>}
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
    <section id="hero" className="relative bg-navy overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-orange/10 rounded-full blur-3xl pointer-events-none" />
      <div className="relative max-w-[1600px] mx-auto px-4 md:px-6 py-10 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="space-y-6 md:space-y-8 min-w-0">
            <Reveal>
              <div className="inline-flex items-center gap-2 text-[11px] md:text-xs font-mono uppercase tracking-[0.25em] text-orange">
                <span className="size-2 bg-orange animate-pulse" aria-hidden="true" />
                Поисковая оптимизация (SEO) для сертификационных центров
              </div>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tighter leading-[0.98] hyphens-auto break-words">
                Строим прогнозируемый канал привлечения <span className="text-orange">квалифицированных заявок</span> для сертификационных центров через поисковый спрос
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="text-base md:text-lg text-offwhite/80 leading-relaxed">
                До начала проекта рассчитываем потенциал роста, анализируем приоритетные документы, категории продукции и сценарии обращения, оцениваем поисковый спрос и показываем, какие целевые запросы может охватить органический поиск. Формируем план развития с измеримыми KPI и прозрачной дорожной картой.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <button type="button" onClick={scrollToCalc} className="btn-orange inline-flex items-center gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-orange">
                <span>Рассчитать потенциал проекта</span>
                <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
              </button>
            </Reveal>
          </div>
          <Reveal delay={200} className="relative min-w-0">
            <HeroDashboard />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const HERO_PANEL = [
  "Потенциал поискового спроса",
  "Приоритетные документы и услуги",
  "Категории продукции",
  "Неохваченные поисковые сценарии",
  "Потенциал роста квалифицированных заявок",
  "KPI проекта",
];

function HeroDashboard() {
  return (
    <div className="relative bg-surface ring-1 ring-white/10 rounded-2xl p-5 md:p-7 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="relative">
        <div className="flex items-center justify-between mb-6">
          <div className="text-[10px] font-mono uppercase tracking-widest text-offwhite/50">Аналитическая панель</div>
          <div className="flex gap-2" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-orange" />
            <span className="h-2 w-2 rounded-full bg-offwhite/20" />
            <span className="h-2 w-2 rounded-full bg-offwhite/20" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          {HERO_PANEL.map((label, i) => (
            <div key={label} className="bg-navy-deep ring-1 ring-white/10 rounded-xl p-4">
              <div className="text-[10px] font-mono uppercase tracking-widest text-orange mb-2">{String(i + 1).padStart(2, "0")}</div>
              <div className="text-sm text-offwhite/80 leading-snug">{label}</div>
            </div>
          ))}
        </div>
        <div className="bg-navy-deep ring-1 ring-white/10 rounded-xl p-4">
          <div className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 mb-3">Схема</div>
          <div className="flex flex-wrap items-center gap-2 text-xs md:text-sm">
            {["Документ", "категория продукции", "сценарий клиента", "заявка"].map((step, i) => (
              <span key={step} className="flex items-center gap-2">
                {i > 0 && <span className="text-orange" aria-hidden="true">→</span>}
                <span className="px-3 py-1.5 bg-navy ring-1 ring-white/10 rounded-lg text-offwhite/80">{step}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============ 2. For whom ============ */
function ForWhom() {
  const segments = [
    { title: "Аккредитованные органы по сертификации", desc: "Развивают направления в пределах своей области аккредитации и привлекают заявки по конкретным видам продукции и документам." },
    { title: "Центры сопровождения сертификации", desc: "Помогают определить задачу, подготовить комплект материалов и организовать взаимодействие с органами и лабораториями." },
    { title: "Испытательные лаборатории", desc: "Получают обращения на испытания продукции и подготовку протоколов в пределах подтвержденной компетенции." },
    { title: "Органы по сертификации систем менеджмента", desc: "Привлекают компании на сертификацию систем менеджмента на соответствие конкретным стандартам." },
    { title: "Центры специализированной документации", desc: "Сопровождают оформление СГР, отказных писем, добровольных документов и других фактически представленных направлений." },
    { title: "Компании по технической документации", desc: "Работают с техническими условиями, руководствами, маркировкой и доказательственными материалами для оценки соответствия." },
  ];
  return (
    <Section
      id="for-whom"
      tag="Для кого"
      title="Этот продукт разработан специально для компаний, которые помогают бизнесу подтверждать соответствие продукции и оформлять необходимые документы"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {segments.map((s, i) => (
          <Reveal key={s.title} delay={i * 60}>
            <article className="h-full bg-surface ring-1 ring-white/10 rounded-2xl p-6 hover:ring-orange/40 transition-colors">
              <span className="text-[10px] font-mono uppercase tracking-widest text-orange">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-lg font-bold tracking-tight mt-4 mb-3">{s.title}</h3>
              <p className="text-sm text-offwhite/70 leading-relaxed">{s.desc}</p>
            </article>
          </Reveal>
        ))}
      </div>
      <Reveal delay={120}>
        <div className="mt-8">
          <Bitrix24Button className="btn-orange inline-flex items-center gap-2 group">
            <span>Найти свой сегмент</span>
            <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
          </Bitrix24Button>
        </div>
      </Reveal>
    </Section>
  );
}

/* ============ 3. Why demand is lost ============ */
function LosingDemand() {
  const chart = [
    { label: "Расходы на платный трафик", level: 82 },
    { label: "Квалифицированные заявки из поиска", level: 24 },
    { label: "Рост стоимости контакта", level: 74 },
    { label: "Неохваченные кластеры спроса", level: 88 },
    { label: "Нагрузка на отдел продаж", level: 69 },
  ];
  return (
    <Section
      id="losing"
      tag="Проблема"
      title="Большинство сертификационных центров продолжают терять поисковый спрос"
      intro={
        <>
          <p>Компании развивают отделы продаж, работают с рекомендациями и партнерами, размещаются в каталогах и инвестируют в контекстную рекламу. Но потенциальные заказчики не находят их по конкретным сочетаниям документа, категории продукции и бизнес-задачи.</p>
          <p>Основная причина — сайт не работает как система привлечения и квалификации заявок. Одна общая страница «Сертификация продукции» не охватывает спрос по сертификатам, декларациям, испытаниям, стандартам, категориям товаров, роли заявителя и сценарию вывода продукции на рынок.</p>
        </>
      }
    >
      <Reveal>
        <div className="bg-surface ring-1 ring-white/10 rounded-2xl p-6 md:p-8 space-y-5">
          <div className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40">Аналитическая схема</div>
          {chart.map((row, i) => (
            <div key={row.label} className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className="text-offwhite/80">{row.label}</span>
                <span className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="h-2 bg-navy-deep rounded-full overflow-hidden ring-1 ring-white/5">
                <div className="h-full bg-orange/70 rounded-full transition-[width] duration-1000 ease-out" style={{ width: `${row.level}%` }} />
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}

/* ============ 4. Recognize yourself ============ */
function Recognize() {
  const cards = [
    "Сайт перечисляет услуги, но квалифицированных заявок из органического поиска почти нет.",
    "Под сертификаты, декларации, испытания и разные категории продукции используется одна общая страница.",
    "Большая часть новых клиентов приходит через рекламу, рекомендации, партнеров или холодные продажи.",
    "Менеджеры получают вопросы «сколько стоит сертификат» без описания продукции, заявителя и задачи.",
    "Компания добавляет новые направления, но поисковая видимость и органический трафик почти не растут.",
    "В аналитике одинаково считаются реальный проект, консультационный вопрос и нецелевое обращение.",
  ];
  return (
    <Section id="recognize" tag="Узнали себя?" title="Если вы узнали хотя бы 2–3 пункта — потенциал роста вашей компании уже есть">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {cards.map((c, i) => (
          <Reveal key={c} delay={i * 60}>
            <div className="h-full bg-navy-deep ring-1 ring-white/10 rounded-2xl p-6 hover:ring-orange/40 transition-colors">
              <span className="text-[10px] font-mono uppercase tracking-widest text-orange">{String(i + 1).padStart(2, "0")}</span>
              <p className="text-sm text-offwhite/80 leading-relaxed mt-4">{c}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal delay={120}>
        <p className="mt-8 text-base md:text-lg text-offwhite/70 leading-relaxed">
          Большинство сертификационных центров теряют спрос не потому, что бизнесу не нужны документы, а потому, что сайт не отвечает на конкретную задачу и не собирает данные для первичной квалификации.
        </p>
      </Reveal>
    </Section>
  );
}

/* ============ 5. Why it happens ============ */
function WhyItHappens() {
  const knows = [
    "какая продукция требует оформления;",
    "кто производитель и заявитель;",
    "страну производства и формат поставки;",
    "предполагаемый документ или применимый стандарт;",
    "какие технические материалы уже подготовлены;",
    "желаемый срок запуска.",
  ];
  const usual = ["Услуги", "Сертификация продукции", "Перечень документов", "Общая форма «Оставить заявку»"];
  const client = ["Задача и продукция", "Применимые сценарии", "Страница под конкретный запрос", "Квалифицирующая форма", "Экспертный разбор"];
  return (
    <Section
      id="why-happens"
      tag="Почему так происходит"
      title="Клиент ищет не сертификационный центр. Он ищет способ оформить документы на конкретную продукцию и не остановить продажи"
      intro={<p>Решение начинается с практической задачи: выпустить продукцию в обращение, импортировать партию, начать продажи на маркетплейсе, выполнить требования торговой сети, участвовать в закупке или подтвердить требования контрагента. Клиент может знать:</p>}
    >
      <Reveal>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
          {knows.map((k) => (
            <li key={k} className="flex items-start gap-3 text-sm text-offwhite/80">
              <span className="w-5 h-5 grid place-items-center bg-orange/15 ring-1 ring-orange/40 text-orange text-xs shrink-0 mt-0.5" aria-hidden="true">→</span>
              <span>{k}</span>
            </li>
          ))}
        </ul>
      </Reveal>
      <Reveal delay={80}>
        <p className="text-base md:text-lg text-offwhite/70 leading-relaxed mb-10">
          При этом клиент не обязан заранее правильно определить процедуру. Если сайт не помогает найти страницу под его задачу, понять этапы и передать исходные данные эксперту, пользователь уходит к конкуренту.
        </p>
      </Reveal>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <Reveal>
          <FlowCard title="Обычный сайт" steps={usual} note="Пользователь самостоятельно пытается определить, какой раздел и документ ему подходят." />
        </Reveal>
        <Reveal delay={100}>
          <FlowCard title="Сайт по логике клиента" steps={client} accent note="Сайт не выдает юридический вывод автоматически, а помогает корректно сформулировать задачу и передать ее специалисту." />
        </Reveal>
      </div>
      <Reveal delay={150}>
        <div className="mt-8 bg-surface ring-1 ring-orange/30 rounded-2xl p-6 text-center">
          <span className="text-sm md:text-base font-bold uppercase tracking-tight text-orange">Структура сайта ≠ поисковое поведение клиента</span>
        </div>
      </Reveal>
    </Section>
  );
}

function FlowCard({ title, steps, note, accent }: { title: string; steps: string[]; note: string; accent?: boolean }) {
  return (
    <div className={`h-full bg-surface ring-1 rounded-2xl p-6 md:p-8 ${accent ? "ring-orange/40" : "ring-white/10"}`}>
      <div className={`text-[10px] font-mono uppercase tracking-widest mb-5 ${accent ? "text-orange" : "text-offwhite/40"}`}>Схема «{title}»</div>
      <div className="space-y-2">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center gap-3">
            <span className={`text-[10px] font-mono tabular-nums ${accent ? "text-orange" : "text-offwhite/40"}`}>{String(i + 1).padStart(2, "0")}</span>
            <span className="flex-1 px-4 py-3 bg-navy ring-1 ring-white/10 rounded-lg text-sm text-offwhite/85">{s}</span>
          </div>
        ))}
      </div>
      <p className="text-sm text-offwhite/60 leading-relaxed mt-5">{note}</p>
    </div>
  );
}

/* ============ 6. How we solve ============ */
function HowWeSolve() {
  const stages = [
    { t: "Анализ отрасли и бизнеса", d: "Изучаем услуги, роли участников, компетенции, категории продукции, экономику, конкурентов и поисковый спрос." },
    { t: "Проектирование структуры", d: "Формируем архитектуру по документам, продукции, требованиям и бизнес-сценариям клиента." },
    { t: "Развитие посадочных страниц", d: "Создаем понятные точки входа с процессом, доказательствами и квалифицирующими формами." },
    { t: "Масштабирование поискового спроса", d: "Охватываем новые подтвержденные направления и категории без массового создания дублей." },
    { t: "Рост количества квалифицированных заявок", d: "Измеряем не только позиции и трафик, но и качество обращений, CRM-статусы и сделки." },
  ];
  return (
    <Section
      id="solution"
      tag="Решение"
      title="Мы превращаем сайт сертификационного центра в систему получения квалифицированных заявок"
      intro={
        <>
          <p>Мы начинаем не с продвижения одной общей страницы. Сначала определяем фактические роли компании и партнеров, приоритетные документы, категории продукции, экономику проекта и критерии квалифицированного обращения.</p>
          <p>После этого строим систему страниц и контента, которую можно масштабировать по подтвержденным направлениям без дублирования и рискованных обещаний.</p>
        </>
      }
    >
      <Timeline stages={stages} />
      <Reveal delay={120}>
        <p className="mt-8 text-base md:text-lg text-offwhite/70 leading-relaxed">
          Мы строим систему, которая развивается вместе с экспертизой центра и становится долгосрочным источником квалифицированных заявок.
        </p>
      </Reveal>
    </Section>
  );
}

function Timeline({ stages }: { stages: { t: string; d: string }[] }) {
  return (
    <div className="relative">
      <div className="absolute left-4 top-2 bottom-2 w-px bg-white/10 hidden md:block" aria-hidden="true" />
      <div className="space-y-4">
        {stages.map((s, i) => (
          <Reveal key={s.t} delay={i * 70}>
            <div className="relative md:pl-14">
              <span className="hidden md:grid absolute left-0 top-5 size-8 place-items-center rounded-full bg-navy-deep ring-1 ring-orange/40 text-[11px] font-mono text-orange">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="bg-surface ring-1 ring-white/10 rounded-2xl p-6 hover:ring-orange/40 transition-colors">
                <span className="md:hidden text-[10px] font-mono uppercase tracking-widest text-orange">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-lg font-bold tracking-tight mt-3 md:mt-0 mb-2">{s.t}</h3>
                <p className="text-sm text-offwhite/70 leading-relaxed">{s.d}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

/* ============ 7. Potential before start ============ */
function PotentialBeforeStart() {
  const cards = [
    { t: "Потенциал поискового спроса", d: "Определяем объем коммерческих запросов, который пока не охвачен сайтом." },
    { t: "Потенциал роста квалифицированных заявок", d: "Оцениваем, как расширение поискового охвата может повлиять на количество релевантных обращений." },
    { t: "Приоритетные направления развития", d: "Показываем документы, категории продукции и сценарии с наибольшим подтвержденным потенциалом." },
    { t: "План работ и KPI", d: "Формируем дорожную карту с понятными этапами и измеримыми показателями без гарантии фиксированных цифр." },
  ];
  return (
    <Section
      id="potential"
      tag="Потенциал проекта"
      title="Перед стартом проекта мы рассчитываем потенциал роста именно для вашей компании"
      intro={
        <>
          <p>Мы изучаем текущий сайт, перечень услуг, фактические компетенции, категории продукции, конкурентов, поисковый спрос, рекламные данные и аналитику, чтобы определить реальные точки роста.</p>
          <p>До начала работ вы получаете предварительную модель и понимаете, за счет каких страниц и кластеров спроса можно увеличить количество квалифицированных заявок.</p>
        </>
      }
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {cards.map((c, i) => (
          <Reveal key={c.t} delay={i * 70}>
            <div className="h-full bg-surface ring-1 ring-white/10 rounded-2xl p-6 md:p-8 hover:ring-orange/40 transition-colors">
              <h3 className="text-lg font-bold tracking-tight mb-3">{c.t}</h3>
              <p className="text-sm text-offwhite/70 leading-relaxed">{c.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ============ 8. Calculator (qualitative) ============ */
const REGIONS = ["Москва и область", "Санкт-Петербург и область", "Центральный ФО", "Приволжский ФО", "Уральский ФО", "Сибирский ФО", "Южный ФО", "Северо-Западный ФО", "Дальневосточный ФО", "Вся Россия"];
const COMPANY_TYPES = [
  "Аккредитованный орган по сертификации",
  "Центр сопровождения сертификации",
  "Испытательная лаборатория",
  "Орган по сертификации систем менеджмента",
  "Компания по специализированной или технической документации",
  "Комбинированная модель",
];
const DIRECTIONS = [
  "Сертификаты и декларации",
  "Испытания продукции",
  "Сертификация систем менеджмента",
  "СГР и специализированные документы",
  "Отказные и добровольные документы",
  "Техническая документация",
];
const PAGE_RANGES = ["1–5", "6–20", "21–50", "Более 50"];

function MultiSelect({ id, label, hint, options, selected, onToggle }: { id: string; label: string; hint?: string; options: string[]; selected: string[]; onToggle: (v: string) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <span className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 block mb-3">{label}</span>
      <button
        type="button"
        id={id}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-3 bg-navy ring-1 ring-white/10 px-4 py-3 text-sm text-left hover:ring-orange/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange transition-colors"
      >
        <span className={selected.length ? "text-offwhite" : "text-offwhite/40"}>
          {selected.length ? selected.join(", ") : hint ?? "Выберите вариант"}
        </span>
        <span className={`text-orange transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true">▾</span>
      </button>
      {open && (
        <div className="mt-2 bg-navy ring-1 ring-white/10 max-h-56 overflow-y-auto">
          {options.map((o) => {
            const active = selected.includes(o);
            return (
              <button
                key={o}
                type="button"
                onClick={() => onToggle(o)}
                className={`w-full text-left px-4 py-2.5 text-sm transition-colors hover:bg-surface focus:outline-none focus-visible:bg-surface ${active ? "text-orange" : "text-offwhite/75"}`}
              >
                <span className="mr-2" aria-hidden="true">{active ? "◼" : "◻"}</span>
                {o}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function Calculator() {
  const [regions, setRegions] = useState<string[]>([]);
  const [companyType, setCompanyType] = useState<string[]>([]);
  const [directions, setDirections] = useState<string[]>([]);
  const [categories, setCategories] = useState("");
  const [pages, setPages] = useState("");
  const [traffic, setTraffic] = useState("");
  const [site, setSite] = useState("");
  const [shown, setShown] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggle = (setter: React.Dispatch<React.SetStateAction<string[]>>) => (value: string) =>
    setter((prev) => (prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]));

  const result = useMemo(() => {
    const scope = [...regions, ...directions];
    return {
      demand: scope.length
        ? `Выбранные направления: ${directions.join(", ") || "не указаны"}. Регионы: ${regions.join(", ") || "не указаны"}.`
        : "Укажите регионы и приоритетные направления.",
      uncovered: pages
        ? `Текущее количество посадочных страниц: ${pages}. Проверяем, для каких документов, категорий продукции и задач нужны отдельные страницы.`
        : "Документы, категории продукции и задачи, для которых необходимо проверить наличие отдельных страниц.",
      priority: categories.trim()
        ? `Указанные категории продукции: ${categories.trim()}. Эти кластеры требуют экспертного анализа.`
        : "Указанные вами кластеры, которые требуют экспертного анализа.",
      profile: [companyType.join(", "), traffic.trim() ? `Текущий органический трафик: ${traffic.trim()}` : null, site.trim() ? `Сайт: ${site.trim()}` : null].filter(Boolean).join(" · "),
    };
  }, [regions, directions, categories, pages, traffic, site, companyType]);

  function handleSubmit() {
    if (!regions.length || !companyType.length || !directions.length) {
      setError("Выберите регион продвижения, тип компании и приоритетные направления.");
      setShown(false);
      return;
    }
    setError(null);
    setShown(true);
  }

  return (
    <Section
      id="calc-section"
      tag="Калькулятор потенциала"
      title="Рассчитайте потенциал роста для вашего сертификационного центра"
      intro={<p>Ответьте на несколько вопросов, и мы подготовим предварительную оценку потенциала проекта. Расчет поможет понять, какие направления требуют анализа и на что обратить внимание в первую очередь.</p>}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <Reveal className="lg:col-span-5">
          <div className="bg-surface ring-1 ring-white/10 p-6 md:p-8 space-y-6 h-full">
            <MultiSelect id="cc-regions" label="Регион продвижения" hint="Выберите один или несколько регионов." options={REGIONS} selected={regions} onToggle={toggle(setRegions)} />
            <MultiSelect id="cc-type" label="Тип компании" hint="Выберите тип компании" options={COMPANY_TYPES} selected={companyType} onToggle={toggle(setCompanyType)} />
            <MultiSelect id="cc-directions" label="Приоритетные направления" hint="Выберите направления" options={DIRECTIONS} selected={directions} onToggle={toggle(setDirections)} />

            <div>
              <label htmlFor="cc-categories" className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 block mb-3">Категории продукции</label>
              <input
                id="cc-categories"
                type="text"
                value={categories}
                onChange={(e) => setCategories(e.target.value)}
                placeholder="Укажите категории продукции."
                className="w-full bg-navy ring-1 ring-white/10 px-4 py-3 text-sm focus:ring-orange outline-none placeholder:text-offwhite/30"
              />
            </div>

            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 block mb-3">Количество существующих посадочных страниц</span>
              <div className="grid grid-cols-2 gap-2">
                {PAGE_RANGES.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPages(p)}
                    aria-pressed={pages === p}
                    className={`px-4 py-3 text-sm ring-1 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-orange ${pages === p ? "bg-orange/10 ring-orange/50 text-orange" : "bg-navy ring-white/10 text-offwhite/75 hover:ring-orange/40"}`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="cc-traffic" className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 block mb-3">Текущий органический трафик</label>
              <input
                id="cc-traffic"
                type="text"
                inputMode="numeric"
                value={traffic}
                onChange={(e) => setTraffic(e.target.value)}
                placeholder="Если не знаете, оставьте поле пустым."
                className="w-full bg-navy ring-1 ring-white/10 px-4 py-3 text-sm focus:ring-orange outline-none placeholder:text-offwhite/30"
              />
            </div>

            <div>
              <label htmlFor="cc-site" className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 block mb-3">Ваш сайт</label>
              <input
                id="cc-site"
                type="text"
                value={site}
                onChange={(e) => setSite(e.target.value)}
                placeholder="Укажите адрес сайта."
                className="w-full bg-navy ring-1 ring-white/10 px-4 py-3 text-sm focus:ring-orange outline-none placeholder:text-offwhite/30"
              />
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              className="w-full bg-orange text-navy font-medium tracking-tight py-4 px-6 hover:bg-orange/90 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-orange"
            >
              Получить предварительную оценку
            </button>
            <p className="text-center text-[11px] text-offwhite/40">
              После нажатия на кнопку вы получите предварительный расчёт
            </p>
            {error && <div className="text-xs text-orange bg-orange/10 ring-1 ring-orange/30 px-3 py-2">{error}</div>}
          </div>
        </Reveal>

        <div className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 ring-1 ring-white/10">
            <CalcCard label="Потенциал поискового спроса" text={shown ? result.demand : "Предварительная оценка охвата по выбранным направлениям."} shown={shown} />
            <CalcCard label="Неохваченные сценарии" text={shown ? result.uncovered : "Документы, категории продукции и задачи, для которых необходимо проверить наличие отдельных страниц."} shown={shown} />
            <CalcCard label="Приоритетные направления" text={shown ? result.priority : "Указанные вами кластеры, которые требуют экспертного анализа."} shown={shown} />
          </div>

          {shown && result.profile && (
            <div className="bg-surface ring-1 ring-white/10 p-4 text-[11px] font-mono uppercase tracking-widest text-offwhite/50 reveal reveal-in">
              {result.profile}
            </div>
          )}

          <div className="bg-surface ring-1 ring-orange/30 p-6 md:p-8">
            <div className="text-[10px] font-mono uppercase tracking-widest text-orange mb-3">Следующий шаг</div>
            <p className="text-sm md:text-base text-offwhite/80 leading-relaxed mb-6">
              Получить экспертный разбор с детальным анализом сайта и спроса.
            </p>
            <Bitrix24Button className="btn-orange inline-flex items-center gap-2 group">
              <span>Получить экспертный расчет</span>
              <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
            </Bitrix24Button>
          </div>
        </div>
      </div>
    </Section>
  );
}

function CalcCard({ label, text, shown }: { label: string; text: string; shown: boolean }) {
  return (
    <div className="bg-navy p-6">
      <div className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 mb-4">{label}</div>
      <p className={`text-sm leading-relaxed transition-opacity duration-500 ${shown ? "text-offwhite/85 opacity-100" : "text-offwhite/50 opacity-80"}`}>{text}</p>
    </div>
  );
}

/* ============ 9. Process ============ */
function Process() {
  const stages = [
    { t: "Экспертная диагностика", d: "Изучаем бизнес, роли компании и партнеров, услуги, сайт, аналитику и поисковый спрос." },
    { t: "Стратегия развития", d: "Определяем точки роста, KPI, приоритетные документы и категории продукции." },
    { t: "Развитие структуры сайта", d: "Проектируем страницы под значимые сочетания документа, продукции и задачи клиента." },
    { t: "Развитие контента", d: "Создаем коммерческие и экспертные материалы, которые помогают понять процесс и принять решение." },
    { t: "Рост поисковой видимости", d: "Расширяем охват целевых коммерческих запросов." },
    { t: "Рост квалифицированных заявок", d: "Оцениваем обращения, причины нецелевых лидов, CRM-статусы и сделки." },
  ];
  return (
    <Section
      id="process"
      tag="Из чего состоит работа"
      title="Пошаговая работа над ростом количества квалифицированных заявок"
      intro={<p>Мы не начинаем с продвижения одной общей страницы. Мы последовательно выстраиваем систему, которая позволяет сайту охватывать больше целевых сценариев и масштабироваться вместе с фактическими направлениями бизнеса.</p>}
    >
      <Timeline stages={stages} />
      <Reveal delay={120}>
        <p className="mt-8 text-base md:text-lg text-offwhite/70 leading-relaxed">
          Каждый следующий этап усиливает предыдущий и постепенно превращает сайт в стабильный канал привлечения квалифицированных заявок.
        </p>
      </Reveal>
    </Section>
  );
}

/* ============ 10. What business gets ============ */
function BusinessGets() {
  const cards = [
    { t: "Больше квалифицированных заявок", d: "Сайт приводит обращения по приоритетным документам, категориям продукции и бизнес-задачам." },
    { t: "Масштабируемая структура", d: "Новое подтвержденное направление становится дополнительной точкой входа." },
    { t: "Меньше зависимости от рекламы", d: "Органический поиск постепенно формирует собственный накопительный поток обращений." },
    { t: "Рост доверия", d: "Прозрачные роли, процесс, доказательства и экспертные материалы помогают принять решение." },
    { t: "Меньше нецелевых запросов", d: "Квалифицирующие формы собирают сведения о продукции и задаче до разговора с менеджером." },
    { t: "Аналитика до сделки", d: "Маркетинг видит не только формы, но и качество лида, статус и результат продажи." },
  ];
  return (
    <Section
      id="results"
      tag="Что получит бизнес"
      title="Вы получаете не позиции, а работающий канал привлечения квалифицированных заявок"
      intro={<p>Мы помогаем превратить сайт сертификационного центра в цифровую систему продаж, которая охватывает реальные сценарии поиска, объясняет сложную услугу, формирует доверие и собирает данные для первичной квалификации проекта.</p>}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {cards.map((c, i) => (
          <Reveal key={c.t} delay={i * 60}>
            <div className="h-full bg-surface ring-1 ring-white/10 rounded-2xl p-6 hover:ring-orange/40 transition-colors">
              <span className="text-[10px] font-mono uppercase tracking-widest text-orange">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-lg font-bold tracking-tight mt-4 mb-3">{c.t}</h3>
              <p className="text-sm text-offwhite/70 leading-relaxed">{c.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ============ 11. Why Re:activno ============ */
function WhyReactivno() {
  const rows = [
    { usual: "Продвигает набор запросов и общий трафик.", ours: "Строит карту спроса и развивает квалифицированные B2B-заявки по приоритетным направлениям." },
    { usual: "Проводит типовой аудит сайта.", ours: "Анализирует роль центра, компетенции, экономику проекта и критерии целевого лида." },
    { usual: "Развивает одну страницу «Сертификация».", ours: "Проектирует систему страниц по документам, категориям продукции и сценариям клиента." },
    { usual: "Показывает отчет по позициям.", ours: "Связывает видимость и трафик с обращениями, качеством лидов и сделками." },
    { usual: "Использует общие тексты и обещания.", ours: "Создает экспертные материалы, проверяемые доказательства и корректные границы ответственности." },
  ];
  return (
    <Section
      id="why"
      tag="Почему выбирают Re:activno"
      title="Почему сертификационные центры выбирают Re:activno"
      intro={<p>Большинство агентств начинают работу с ключевых слов и технического аудита. Мы начинаем с понимания бизнес-модели, фактических ролей, приоритетных документов, категорий продукции, экономики проекта и того, как клиент принимает решение.</p>}
    >
      <div className="ring-1 ring-white/10">
        <div className="hidden md:grid grid-cols-2 gap-px bg-white/10">
          <div className="bg-navy-deep px-6 py-4 text-[10px] font-mono uppercase tracking-widest text-offwhite/40">Обычный подход</div>
          <div className="bg-navy-deep px-6 py-4 text-[10px] font-mono uppercase tracking-widest text-orange">Отраслевой продукт Re:activno</div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10">
          {rows.map((r) => (
            <div key={r.usual} className="contents">
              <Reveal className="bg-navy p-6">
                <div className="md:hidden text-[10px] font-mono uppercase tracking-widest text-offwhite/40 mb-3">Обычный подход</div>
                <p className="text-sm text-offwhite/60 leading-relaxed">{r.usual}</p>
              </Reveal>
              <Reveal className="bg-navy p-6" delay={60}>
                <div className="md:hidden text-[10px] font-mono uppercase tracking-widest text-orange mb-3">Отраслевой продукт Re:activno</div>
                <p className="text-sm text-offwhite/85 leading-relaxed">{r.ours}</p>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
      <Reveal delay={120}>
        <blockquote className="mt-8 bg-surface ring-1 ring-orange/30 rounded-2xl p-6 md:p-8 text-base md:text-xl text-offwhite/90 leading-relaxed">
          «Мы не начинаем работу с обещаний. Мы начинаем ее с понимания вашего бизнеса, поискового спроса и расчета потенциала роста».
        </blockquote>
      </Reveal>
    </Section>
  );
}

/* ============ 12. Team ============ */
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
      <div className="max-w-4xl space-y-10">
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

/* ============ 13. FAQ ============ */
const FAQ_ITEMS = [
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

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Section id="faq" tag="FAQ" title="Частые вопросы">
      <Reveal>
        <div className="ring-1 ring-white/10">
          {FAQ_ITEMS.map((it, i) => {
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
                  <span className={`text-orange text-2xl leading-none transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`} aria-hidden="true">+</span>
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

/* ============ 14. Final CTA ============ */
function FinalCTA() {
  const perks = [
    "изучим структуру сайта и перечень услуг;",
    "покажем, какие документы, категории продукции и сценарии спроса не охвачены;",
    "оценим качество текущих точек входа и форм;",
    "определим основные направления развития;",
    "подготовим рекомендации по структуре, контенту и аналитике.",
  ];
  return (
    <section id="cta" className="px-4 md:px-6 py-10 md:py-16 bg-navy">
      <div className="max-w-[1600px] mx-auto bg-surface ring-1 ring-orange/30 p-6 sm:p-8 md:p-16 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
        <div className="absolute top-0 right-0 w-64 h-64 bg-orange/10 blur-3xl pointer-events-none" />
        <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <Reveal className="text-left min-w-0">
            <div className="flex items-center gap-2 mb-6">
              <span className="size-2 bg-orange animate-pulse" />
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-orange">Экспертный разбор · без обязательств</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tighter leading-[0.98]">
              Узнайте, какой <span className="text-orange">потенциал роста</span> есть у вашего сертификационного центра
            </h2>
            <div className="mt-8">
              <div className="text-[10px] font-mono uppercase tracking-widest text-offwhite/40 mb-4">На экспертном разборе мы</div>
              <ul className="space-y-3">
                {perks.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm text-offwhite/85">
                    <span className="w-5 h-5 grid place-items-center bg-orange/15 ring-1 ring-orange/40 text-orange text-xs shrink-0 mt-0.5" aria-hidden="true">✓</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-sm text-offwhite/60 mt-6 leading-relaxed">
              После встречи вы получите понятное представление о текущей ситуации и возможностях развития без гарантии фиксированного результата и без каких-либо обязательств.
            </p>
            <div className="mt-8">
              <Bitrix24Button className="btn-orange inline-flex items-center gap-2 group">
                <span>Получить экспертный разбор</span>
                <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
              </Bitrix24Button>
            </div>
          </Reveal>
          <Reveal delay={150} className="w-full min-w-0">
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
          <span aria-hidden="true">←</span> Назад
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
      meta.setAttribute("content", "Поисковая оптимизация (SEO) для сертификационных центров: канал квалифицированных заявок по документам, категориям продукции и сценариям клиента.");
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page-wrapper">
      <SiteHeader variant="subpage" />
      <Breadcrumbs />
      <main>
        <Hero />
        <ForWhom />
        <LosingDemand />
        <Recognize />
        <WhyItHappens />
        <HowWeSolve />
        <PotentialBeforeStart />
        <Calculator />
        <Process />
        <BusinessGets />
        <WhyReactivno />
        <Team />
        <FAQ />
        <FinalCTA />
      </main>
      <SiteFooter />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FAQ_ITEMS.map((it) => ({
          "@type": "Question",
          name: it.q,
          acceptedAnswer: { "@type": "Answer", text: it.a },
        })),
      }) }} />
    </div>
  );
}
