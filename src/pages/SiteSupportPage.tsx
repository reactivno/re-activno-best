import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import BitrixForm from "@/components/BitrixForm";

/* ─── Constants ─── */

const PAGE_URL = "https://re-activno.ru/site-support";
const PAGE_TITLE = "Техническое сопровождение и обслуживание сайтов | Re:activno";
const PAGE_DESC =
  "Технический контроль сайта: мониторинг доступности, резервные копии, контроль домена и SSL, совместимые обновления и до 4 микроправок в год.";
const PRICE = "13 900 ₽ в год";
const CTA_LABEL = "Проверить, подходит ли мой сайт";

const navAnchors = [
  { href: "#included", label: "Что входит" },
  { href: "#for-whom", label: "Кому подходит" },
  { href: "#connect", label: "Подключение" },
  { href: "#faq", label: "FAQ" },
];

/* ─── Analytics ─── */

type YmFn = (id: number, action: string, goal?: string, params?: Record<string, unknown>) => void;

function track(goal: string, params?: Record<string, unknown>) {
  const ym = (window as unknown as { ym?: YmFn }).ym;
  if (typeof ym === "function") {
    try {
      ym(86254223, "reachGoal", goal, params);
    } catch {
      /* noop */
    }
  }
}

function collectUtm() {
  const p = new URLSearchParams(window.location.search);
  const utm: Record<string, string> = {};
  ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].forEach((k) => {
    const v = p.get(k);
    if (v) utm[k] = v;
  });
  return utm;
}

/* ─── Animated helper ─── */

function FadeIn({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="ss-check-svg" aria-hidden="true">
    <circle cx="12" cy="12" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.35" />
    <path d="M8 12L11 15L16 9" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const DashIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="ss-check-svg" aria-hidden="true">
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" opacity="0.3" />
    <path d="M8 12H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/* ─── Data ─── */

const heroBenefits = [
  "Контроль доступности сайта",
  "Резервные копии",
  "Контроль домена и SSL",
  "Проверка CMS, PHP и компонентов",
  "До 4 небольших изменений в год",
];

const statusPanel = [
  { label: "Сайт", value: "доступность контролируется" },
  { label: "SSL", value: "под контролем" },
  { label: "Резервные копии", value: "настроены" },
  { label: "Домен", value: "срок отслеживается" },
  { label: "CMS и PHP", value: "состояние проверяется" },
];

const risks = [
  { num: "01", title: "Сайт может перестать открываться", desc: "Ошибка хостинга, сертификата или компонентов может возникнуть незаметно для владельца." },
  { num: "02", title: "Можно пропустить продление домена", desc: "Если никто не контролирует срок регистрации, компания рискует временно потерять сайт и корпоративную почту." },
  { num: "03", title: "Резервной копии может не оказаться", desc: "Без актуальной копии восстановление сайта после ошибки или сбоя становится сложнее и дороже." },
  { num: "04", title: "CMS и PHP со временем устаревают", desc: "Старые версии перестают поддерживаться и могут повышать риск ошибок и проблем безопасности." },
  { num: "05", title: "Формы и контакты могут работать некорректно", desc: "Посетитель видит сайт, но заявка не отправляется или попадает не тому сотруднику." },
];

const included = [
  { num: "01", title: "Размещение и хостинг", desc: "После проверки определим подходящий вариант: разместим сайт на контролируемой инфраструктуре Re:activno или возьмём под наблюдение его текущее размещение." },
  { num: "02", title: "Мониторинг доступности", desc: "Контролируем, открывается ли сайт, нет ли критической ошибки и корректно ли работает SSL." },
  { num: "03", title: "Резервное копирование", desc: "Настраиваем регулярное создание резервных копий и создаём дополнительную копию перед значимыми техническими обновлениями." },
  { num: "04", title: "Контроль CMS и PHP", desc: "Проверяем состояние CMS, PHP, модулей и других важных компонентов. Безопасные совместимые обновления выполняем в рамках тарифа." },
  { num: "05", title: "Базовый контроль безопасности", desc: "Выявляем технические факторы, которые могут повышать риск ошибок, заражения или взлома сайта." },
  { num: "06", title: "Контроль домена и SSL", desc: "Фиксируем регистратора и срок домена, следим за сроком и корректной работой SSL, напоминаем о необходимости продления." },
  {
    num: "07",
    title: "Контроль требований к сайтам",
    desc: "Отслеживаем существенные изменения требований, которые непосредственно затрагивают типовые корпоративные сайты: формы обратной связи, обработку персональных данных, согласия и обязательные информационные элементы.",
    note: "Услуга не заменяет юридическое сопровождение и не гарантирует полное соответствие всей деятельности компании законодательству.",
  },
  {
    num: "08",
    title: "Небольшие изменения на сайте",
    desc: "В тариф входят до 4 микроправок в год. Одна микроправка — до 15 минут работы специалиста в существующей структуре сайта.",
    list: [
      "заменить телефон, адрес или цену",
      "заменить сотрудника или фотографию",
      "изменить несколько строк текста",
      "разместить небольшую готовую новость, предоставленную клиентом",
    ],
  },
];

const compare = [
  {
    title: "Обычный хостинг",
    items: [
      "предоставляет место для размещения сайта",
      "не контролирует актуальность информации",
      "не отслеживает техническое состояние сайта целиком",
      "не выполняет небольшие изменения",
      "у клиента нет выделенной ответственной команды",
    ],
    muted: true,
  },
  {
    title: "Сайт под присмотром",
    featured: true,
    items: [
      "контроль доступности сайта",
      "резервные копии",
      "контроль домена и SSL",
      "проверка CMS, PHP и компонентов",
      "базовый контроль технических рисков",
      "до 4 микроправок в год",
      "ответственная команда, к которой можно обратиться",
    ],
    price: PRICE,
  },
  {
    title: "Полноценное обслуживание",
    items: [
      "подходит для сайтов с постоянным потоком задач",
      "регулярное обновление разделов и каталога",
      "разработка новых страниц и функций",
      "постоянные доработки",
      "индивидуальный объём и стоимость работ",
    ],
    muted: true,
  },
];

const fits = [
  "корпоративным сайтам и сайтам-визиткам",
  "небольшим каталогам",
  "сайтам, информация на которых меняется несколько раз в год",
  "компаниям без собственного технического специалиста",
  "сайтам без сложных интеграций и критичных бизнес-процессов",
  "компаниям, которым нужен понятный ответственный за техническое состояние сайта",
];

const notFits = [
  "крупным интернет-магазинам",
  "сайтам с постоянно меняющимся каталогом",
  "сложным личным кабинетам и самописным системам",
  "проектам с критичными интеграциями с 1С, CRM или ERP",
  "высоконагруженным сайтам",
  "проектам с постоянной разработкой",
  "уже заражённым или аварийным сайтам",
  "проектам, которым требуется круглосуточный SLA 24/7",
];

const inPrice = [
  "предварительная техническая диагностика",
  "фиксация исходного состояния сайта",
  "настройка мониторинга",
  "контроль доступности сайта",
  "контроль домена и SSL",
  "резервное копирование",
  "проверка CMS, PHP и важных компонентов",
  "безопасные совместимые обновления",
  "базовый контроль технических рисков",
  "до 4 микроправок в год",
  "регулярная информация о состоянии сайта",
];

const notInPrice = [
  "восстановление уже заражённого или аварийного сайта",
  "новые страницы, блоки и функции",
  "дизайн и редизайн",
  "изменение структуры сайта",
  "SEO, реклама и копирайтинг",
  "массовые изменения каталога",
  "интеграции с CRM, 1С и другими системами",
  "исправление большого объёма старого кода",
  "сложные миграции",
  "лицензии и сторонние платные сервисы",
  "стоимость продления домена",
  "платный SSL-сертификат",
  "юридическое сопровождение",
  "круглосуточная техническая поддержка",
];

const priceIncludes = [
  "один сайт",
  "технический контроль в течение года",
  "резервные копии",
  "контроль домена и SSL",
  "совместимые технические обновления",
  "до 4 микроправок",
];

const steps = [
  { num: "01", title: "Вы отправляете адрес сайта", desc: "Для предварительной проверки нужен только URL. Логины и пароли в форме не запрашиваются." },
  { num: "02", title: "Мы проводим диагностику", desc: "Проверяем тип сайта, CMS, размещение, доступность, SSL и основные технические риски." },
  {
    num: "03",
    title: "Сообщаем результат",
    desc: "Возможны три варианта:",
    list: [
      "сайт подходит для стандартного тарифа",
      "сначала необходимо выполнить отдельные исправления",
      "сайту требуется полноценное обслуживание или индивидуальный тариф",
    ],
  },
  { num: "04", title: "Заключаем договор", desc: "Фиксируем один сайт, срок обслуживания, стоимость, состав тарифа и порядок выполнения дополнительных работ." },
  { num: "05", title: "Подключаем сайт", desc: "После заключения договора и оплаты получаем необходимые доступы, создаём резервную копию и настраиваем мониторинг." },
];

const faq = [
  { q: "Какие сайты можно подключить?", a: "Стандартный тариф подходит для корпоративных сайтов, сайтов-визиток и небольших каталогов, на которых нет постоянного потока изменений и сложных критичных интеграций." },
  { q: "Хостинг входит в стоимость?", a: "Вариант размещения определяется после проверки. Сайт может быть размещён на контролируемой инфраструктуре Re:activno либо остаться на текущем хостинге под нашим наблюдением, если он соответствует техническим требованиям." },
  { q: "Вы будете обновлять CMS и PHP?", a: "Мы выполняем безопасные совместимые обновления. Если обновление требует программирования, переработки сайта, миграции или покупки лицензий, такие работы оцениваются отдельно." },
  { q: "Что делать, если сайт уже заражён или не работает?", a: "Сначала потребуется отдельная диагностика и восстановление. После устранения проблем мы сможем рассмотреть подключение сайта к годовому тарифу." },
  { q: "Продление домена и SSL входит в цену?", a: "Мы контролируем сроки и напоминаем о продлении. Стоимость домена и платного SSL-сертификата оплачивается отдельно." },
  { q: "Что считается микроправкой?", a: "Это небольшое изменение в существующей структуре сайта, которое занимает до 15 минут: например, замена телефона, адреса, цены, фотографии или нескольких строк текста." },
  { q: "Можно ли в рамках тарифа создать новую страницу?", a: "Нет. Новые страницы, блоки, функции, дизайн и изменение структуры оцениваются отдельно." },
  { q: "Вы гарантируете, что сайт невозможно взломать?", a: "Нет, абсолютную безопасность невозможно гарантировать. Мы контролируем техническое состояние сайта и выявляем факторы, которые могут повышать риск проблем безопасности." },
  { q: "Это круглосуточная техническая поддержка?", a: "Нет. Стандартный тариф не включает SLA 24/7. Если сайту требуется круглосуточный контроль и гарантированное время реакции, необходим индивидуальный формат обслуживания." },
];

/* ─── FAQ accordion ─── */

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="seo-faq-list">
      {faq.map((item, i) => (
        <div key={i} className="seo-faq-item">
          <button className="seo-faq-q" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
            <span>{item.q}</span>
            <motion.span className="seo-faq-chevron" animate={{ rotate: open === i ? 180 : 0 }} transition={{ duration: 0.25 }}>
              ▾
            </motion.span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div
                className="seo-faq-a-wrap"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <p className="seo-faq-a">{item.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

/* ─── Head / structured data ─── */

function useSeoHead() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = PAGE_TITLE;

    const created: HTMLElement[] = [];
    const setMeta = (attr: "name" | "property", key: string, content: string) => {
      let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
      const prev = el?.getAttribute("content") ?? null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
        created.push(el);
      } else {
        el.dataset.ssPrev = prev ?? "";
      }
      el.setAttribute("content", content);
      return el;
    };

    const restore: Array<() => void> = [];
    const touched: HTMLMetaElement[] = [];
    (
      [
        ["name", "description", PAGE_DESC],
        ["property", "og:title", PAGE_TITLE],
        ["property", "og:description", PAGE_DESC],
        ["property", "og:url", PAGE_URL],
        ["property", "og:image", "https://re-activno.ru/og.png"],
        ["name", "twitter:title", PAGE_TITLE],
        ["name", "twitter:description", PAGE_DESC],
      ] as Array<["name" | "property", string, string]>
    ).forEach(([a, k, v]) => touched.push(setMeta(a, k, v)));

    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const prevCanonical = canonical?.getAttribute("href") ?? null;
    if (canonical) canonical.setAttribute("href", PAGE_URL);

    const ld = document.createElement("script");
    ld.type = "application/ld+json";
    ld.textContent = JSON.stringify([
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Техническое сопровождение и обслуживание сайтов",
        alternateName: "Сайт под присмотром",
        serviceType: "Техническое сопровождение сайта",
        url: PAGE_URL,
        description: PAGE_DESC,
        provider: {
          "@type": "Organization",
          name: "Re:activno",
          url: "https://re-activno.ru/",
          telephone: "+78412461415",
          email: "info@re-activno.ru",
          address: { "@type": "PostalAddress", streetAddress: "ул. Красная, 9", addressLocality: "Пенза", addressCountry: "RU" },
        },
        areaServed: { "@type": "Country", name: "Россия" },
        offers: { "@type": "Offer", price: "13900", priceCurrency: "RUB", url: PAGE_URL, category: "Годовой тариф за один сайт" },
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ]);
    document.head.appendChild(ld);

    return () => {
      document.title = prevTitle;
      created.forEach((el) => el.remove());
      touched.forEach((el) => {
        if (el.dataset.ssPrev !== undefined) {
          el.setAttribute("content", el.dataset.ssPrev);
          delete el.dataset.ssPrev;
        }
      });
      if (canonical && prevCanonical) canonical.setAttribute("href", prevCanonical);
      restore.forEach((f) => f());
      ld.remove();
    };
  }, []);
}

/* ─── Page ─── */

export default function SiteSupportPage() {
  const [modalOpen, setModalOpen] = useState(false);
  useSeoHead();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    document.body.style.overflow = modalOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [modalOpen]);

  const openForm = (place: string) => {
    track("site_support_cta_click", { place });
    track("site_support_form_open", { place, page: window.location.href, referrer: document.referrer, ...collectUtm() });
    setModalOpen(true);
  };

  const Cta = ({ place, className = "" }: { place: string; className?: string }) => (
    <div className={`ss-cta-wrap ${className}`}>
      <motion.button type="button" className="dev-btn-primary" onClick={() => openForm(place)} whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.98 }}>
        {CTA_LABEL}
      </motion.button>
    </div>
  );

  return (
    <div className="page-wrapper">
      <SiteHeader variant="seo" navLinks={navAnchors} />

      <main>
        {/* ═══ HERO ═══ */}
        <section className="dev-section ss-hero" id="hero">
          <div className="dev-section-inner ss-hero-grid">
            <FadeIn className="ss-hero-title-wrap">
              <p className="dev-section-tag">Техническое сопровождение сайтов</p>
              <h1 className="dev-heading ss-h1">
                Сайт есть. Постоянных задач нет. Но оставлять его <span className="dev-heading-accent">без присмотра</span> не стоит.
              </h1>
            </FadeIn>
            <div className="ss-hero-copy">
              <FadeIn>
                <p className="dev-text-lead">
                  Возьмём сайт под технический контроль за 13 900 ₽ в год: будем следить за его доступностью, резервными копиями, доменом, SSL и базовым техническим
                  состоянием.
                </p>
              </FadeIn>
              <FadeIn delay={0.1}>
                <ul className="ss-hero-benefits">
                  {heroBenefits.map((b) => (
                    <li key={b} className="ss-list-item">
                      <CheckIcon />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </FadeIn>
              <FadeIn delay={0.2}>
                <div className="ss-hero-price">
                  <span className="ss-hero-price-value">13 900 ₽</span>
                  <span className="ss-hero-price-unit">в год за один сайт</span>
                </div>
                <Cta place="hero" />
                <p className="dev-hero-micro ss-micro">
                  Предварительная проверка сайта — бесплатно. Сначала определим его техническое состояние и только после этого предложим подходящий вариант.
                </p>
              </FadeIn>
            </div>

            <FadeIn delay={0.15} className="ss-panel-wrap">
              <div className="ss-panel" aria-label="Сайт под контролем">
                <div className="ss-panel-head">
                  <span className="ss-panel-dot" />
                  <span className="ss-panel-title">Сайт под контролем</span>
                </div>
                <ul className="ss-panel-list">
                  {statusPanel.map((s, i) => (
                    <motion.li
                      key={s.label}
                      className="ss-panel-row"
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                    >
                      <span className="ss-panel-label">{s.label}</span>
                      <span className="ss-panel-value">
                        <span className="ss-pulse" />
                        {s.value}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ═══ RISKS ═══ */}
        <section className="dev-section dev-section-alt" id="risks">
          <div className="dev-section-inner">
            <FadeIn>
              <p className="dev-section-tag">Сайт работает — но это не значит, что с ним всё в порядке</p>
              <h2 className="dev-heading">Технические проблемы часто становятся заметны только тогда, когда сайт уже перестаёт работать</h2>
              <p className="dev-text-lead">
                Даже если информация на сайте меняется всего несколько раз в год, у сайта остаются домен, хостинг, SSL-сертификат, система управления, резервные копии
                и формы заявок. Всё это требует периодического контроля.
              </p>
            </FadeIn>
            <div className="ss-grid ss-grid-3">
              {risks.map((r, i) => (
                <FadeIn key={r.num} delay={i * 0.08}>
                  <div className="ss-card">
                    <span className="ss-card-num">{r.num}</span>
                    <h3 className="ss-card-title">{r.title}</h3>
                    <p className="ss-card-desc">{r.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ WHAT'S INCLUDED ═══ */}
        <section className="dev-section" id="included">
          <div className="dev-section-inner">
            <FadeIn>
              <p className="dev-section-tag">Сайт под присмотром</p>
              <h2 className="dev-heading">Базовый технический контроль без оплаты полноценного ежемесячного сопровождения</h2>
            </FadeIn>
            <div className="ss-grid ss-grid-2">
              {included.map((item, i) => (
                <FadeIn key={item.num} delay={i * 0.06}>
                  <div className="ss-card">
                    <span className="ss-card-num">{item.num}</span>
                    <h3 className="ss-card-title">{item.title}</h3>
                    <p className="ss-card-desc">{item.desc}</p>
                    {item.list && (
                      <ul className="ss-inner-list">
                        {item.list.map((l) => (
                          <li key={l} className="ss-list-item ss-list-item--sm">
                            <CheckIcon />
                            <span>{l}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {item.note && <p className="ss-note">{item.note}</p>}
                  </div>
                </FadeIn>
              ))}
            </div>
            <Cta place="included" className="ss-cta-center" />
          </div>
        </section>

        {/* ═══ COMPARE ═══ */}
        <section className="dev-section dev-section-alt" id="compare">
          <div className="dev-section-inner">
            <FadeIn>
              <p className="dev-section-tag">Не просто хостинг</p>
              <h2 className="dev-heading">Чем «Сайт под присмотром» отличается от других форматов</h2>
            </FadeIn>
            <div className="ss-compare-grid">
              {compare.map((c, i) => (
                <FadeIn key={c.title} delay={i * 0.1}>
                  <div className={`ss-compare-card${c.featured ? " ss-compare-card--featured" : ""}`}>
                    {c.featured && <span className="ss-badge">Рекомендуем</span>}
                    <h3 className="ss-compare-title">{c.title}</h3>
                    <ul className="ss-inner-list">
                      {c.items.map((it) => (
                        <li key={it} className="ss-list-item ss-list-item--sm">
                          {c.featured ? <CheckIcon /> : <DashIcon />}
                          <span>{it}</span>
                        </li>
                      ))}
                    </ul>
                    {c.price && <p className="ss-compare-price">{c.price}</p>}
                  </div>
                </FadeIn>
              ))}
            </div>
            <FadeIn>
              <p className="ss-after-text">
                Если сайту постоянно нужны новые страницы, функции, интеграции или регулярное обновление каталога, мы предложим полноценное обслуживание или
                индивидуальный тариф.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* ═══ FOR WHOM ═══ */}
        <section className="dev-section" id="for-whom">
          <div className="dev-section-inner">
            <FadeIn>
              <p className="dev-section-tag">Для кого</p>
              <h2 className="dev-heading">Подходит компаниям, у которых сайт работает, но им почти никто не занимается</h2>
            </FadeIn>
            <div className="ss-two-col">
              <FadeIn>
                <div className="ss-card ss-card--full">
                  <h3 className="ss-col-title">Подходит</h3>
                  <ul className="ss-inner-list">
                    {fits.map((f) => (
                      <li key={f} className="ss-list-item">
                        <CheckIcon />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
              <FadeIn delay={0.1}>
                <div className="ss-card ss-card--full ss-card--muted">
                  <h3 className="ss-col-title">Потребуется другой формат</h3>
                  <ul className="ss-inner-list">
                    {notFits.map((f) => (
                      <li key={f} className="ss-list-item">
                        <DashIcon />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            </div>
            <FadeIn>
              <p className="ss-after-text">
                Если стандартный тариф не подходит, после проверки мы предложим предварительное восстановление, полноценное обслуживание или индивидуальный формат
                работы.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* ═══ WHAT'S IN THE PRICE ═══ */}
        <section className="dev-section dev-section-alt" id="scope">
          <div className="dev-section-inner">
            <FadeIn>
              <p className="dev-section-tag">Состав тарифа</p>
              <h2 className="dev-heading">Один сайт под техническим контролем в течение года</h2>
            </FadeIn>
            <div className="ss-two-col">
              <FadeIn>
                <div className="ss-card ss-card--full">
                  <h3 className="ss-col-title">В тариф входит</h3>
                  <ul className="ss-inner-list">
                    {inPrice.map((f) => (
                      <li key={f} className="ss-list-item ss-list-item--sm">
                        <CheckIcon />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
              <FadeIn delay={0.1}>
                <div className="ss-card ss-card--full ss-card--muted">
                  <h3 className="ss-col-title">Оценивается и оплачивается отдельно</h3>
                  <ul className="ss-inner-list">
                    {notInPrice.map((f) => (
                      <li key={f} className="ss-list-item ss-list-item--sm">
                        <DashIcon />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            </div>
            <FadeIn>
              <p className="ss-after-text">
                Если во время проверки обнаружатся проблемы, которые нужно устранить до подключения, мы сначала отдельно оценим эти работы.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* ═══ PRICE ═══ */}
        <section className="dev-section ss-price-section" id="price">
          <div className="dev-section-inner">
            <FadeIn>
              <div className="ss-price-block">
                <div className="ss-price-header">
                  <p className="dev-section-tag">Стоимость</p>
                  <h2 className="dev-heading ss-price-heading">
                    <span className="dev-heading-accent">13 900 ₽</span> в год за один сайт
                  </h2>
                </div>
                <div className="ss-price-body">
                  <div className="ss-price-main">
                    <p className="ss-price-text">
                      Вы платите не за часы программиста и не только за размещение сайта. Вы передаёте команде Re:activno ответственность за его базовое техническое
                      состояние.
                    </p>
                    <ul className="ss-price-list">
                      {priceIncludes.map((p) => (
                        <li key={p} className="ss-list-item">
                          <CheckIcon />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="ss-price-action">
                    <Cta place="price" />
                    <p className="ss-micro ss-price-micro">
                      Сначала бесплатно проверим сайт. Если стандартный тариф ему не подходит, честно скажем об этом и предложим другой вариант.
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* ═══ CONNECT STEPS ═══ */}
        <section className="dev-section" id="connect">
          <div className="dev-section-inner">
            <FadeIn>
              <p className="dev-section-tag">Подключение</p>
              <h2 className="dev-heading">Сначала проверяем сайт — затем принимаем решение</h2>
            </FadeIn>
            <div className="ss-steps">
              {steps.map((s, i) => (
                <FadeIn key={s.num} delay={i * 0.08}>
                  <div className="ss-step">
                    <div className="ss-step-num">{s.num}</div>
                    <div className="ss-step-body">
                      <h3 className="ss-card-title">{s.title}</h3>
                      <p className="ss-card-desc">{s.desc}</p>
                      {s.list && (
                        <ul className="ss-inner-list">
                          {s.list.map((l) => (
                            <li key={l} className="ss-list-item ss-list-item--sm">
                              <CheckIcon />
                              <span>{l}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ FAQ ═══ */}
        <section className="dev-section dev-section-alt" id="faq">
          <div className="dev-section-inner">
            <FadeIn>
              <p className="dev-section-tag">FAQ</p>
              <h2 className="dev-heading">Частые вопросы</h2>
            </FadeIn>
            <FadeIn delay={0.1}>
              <Faq />
            </FadeIn>
            <FadeIn delay={0.15}>
              <p className="ss-after-text">
                Остались вопросы? Позвоните нам:{" "}
                <a href="tel:+78412461415" className="seo-faq-phone" onClick={() => track("site_support_phone_click")}>
                  +7 (841) 246-14-15
                </a>
              </p>
            </FadeIn>
          </div>
        </section>

        {/* ═══ FINAL CTA ═══ */}
        <section className="dev-section" id="cta-final">
          <div className="dev-section-inner ss-final-inner">
            <FadeIn className="ss-final-text">
              <p className="dev-section-tag">Бесплатная предварительная проверка</p>
              <h2 className="dev-heading">Проверим, подходит ли ваш сайт для тарифа «Сайт под присмотром»</h2>
              <p className="dev-text-lead">
                Оставьте адрес сайта и контактные данные. Мы посмотрим его базовое техническое состояние и сообщим, можно ли подключить стандартный тариф или сначала
                потребуются дополнительные работы.
              </p>
            </FadeIn>
            <FadeIn delay={0.1} className="ss-final-form">
              <div className="ss-form-card">
                <BitrixForm src="https://cdn-ru.bitrix24.ru/b2952919/crm/form/loader_252.js" data="inline/252/4yg4hn" />
                <p className="ss-micro">Для предварительной проверки не нужны логины, пароли и доступы к сайту.</p>
              </div>
            </FadeIn>
          </div>
        </section>
      </main>

      <SiteFooter />

      {/* ═══ Modal with Bitrix24 form ═══ */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            <motion.div
              className="modal-card ss-modal-card"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25 }}
            >
              <button className="modal-close" onClick={() => setModalOpen(false)} aria-label="Закрыть">
                ✕
              </button>
              <h3 className="modal-heading">
                Сайт под присмотром — <span className="gradient-text">проверка сайта</span>
              </h3>
              <p className="modal-subtitle">Оставьте адрес сайта и контакты — сообщим, подходит ли он для стандартного тарифа.</p>
              <BitrixForm src="https://cdn-ru.bitrix24.ru/b2952919/crm/form/loader_252.js" data="inline/252/4yg4hn" />
              <p className="ss-micro">Для предварительной проверки не нужны логины, пароли и доступы к сайту.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
