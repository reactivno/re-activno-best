import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import BitrixForm from "@/components/BitrixForm";

/* ─── Constants ─── */

const PAGE_URL = "https://re-activno.ru/site-support";
const PAGE_TITLE = "Техническое сопровождение и обслуживание сайтов | Re:activno";
const PAGE_DESC =
  "Техническое сопровождение сайта: регулярная проверка работы, резервные копии, контроль домена, безопасного соединения и состояния сайта.";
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

/* Keeps short Russian service words with the word that follows them. */
const shortRussianWords = /(^|[\s([{«„"—–-])(а|в|и|к|о|с|у|не|но|во|до|за|из|на|от|по|под|при|для)\s+(?=\S)/giu;

function fixRussianLineBreaks(root: HTMLElement) {
  const formatTextNode = (node: Text) => {
    const parent = node.parentElement;
    if (!parent || parent.closest(".b24-form, script, style")) return;

    const formatted = (node.nodeValue ?? "")
      .replace(shortRussianWords, "$1$2\u00a0")
      .replace(/того,\s+кто/giu, "того,\u00a0кто");

    if (formatted !== node.nodeValue) node.nodeValue = formatted;
  };

  const formatTree = (target: Node) => {
    if (target.nodeType === Node.TEXT_NODE) {
      formatTextNode(target as Text);
      return;
    }
    const walker = document.createTreeWalker(target, NodeFilter.SHOW_TEXT);
    let node = walker.nextNode();
    while (node) {
      formatTextNode(node as Text);
      node = walker.nextNode();
    }
  };

  formatTree(root);
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.type === "characterData") formatTree(mutation.target);
      mutation.addedNodes.forEach(formatTree);
    });
  });
  observer.observe(root, { childList: true, subtree: true, characterData: true });
  return () => observer.disconnect();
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
  "Следим, чтобы сайт работал",
  "Создаём резервные копии",
  "Контролируем срок домена",
  "Проверяем безопасность сайта",
  "Вносим небольшие изменения",
];

const statusPanel = [
  { label: "Работа сайта", value: "под контролем" },
  { label: "Резервные копии", value: "под контролем" },
  { label: "Срок домена", value: "под контролем" },
  { label: "Безопасное соединение", value: "под контролем" },
  { label: "Состояние сайта", value: "под контролем" },
];

const risks = [
  { num: "01", title: "Сайт может неожиданно перестать открываться", desc: "Клиенты не смогут посмотреть услуги, найти контакты или отправить заявку и уйдут на сайты конкурентов." },
  { num: "02", title: "Можно пропустить оплату домена", desc: "Если вовремя не продлить адрес сайта, он перестанет открываться. Вместе с ним может перестать работать и корпоративная почта." },
  { num: "03", title: "Посетители могут увидеть предупреждение об опасности", desc: "Если закончится срок защищённого соединения, браузер предупредит человека, что сайт небезопасен. Многие посетители просто закроют страницу." },
  { num: "04", title: "Резервной копии может не оказаться", desc: "После сбоя, ошибки или заражения сайт будет не из чего восстановить. Можно потерять тексты, фотографии, товары и другие материалы." },
  { num: "05", title: "Устаревший сайт становится более уязвимым", desc: "Со временем система, на которой работает сайт, перестаёт поддерживаться. Из-за этого могут появляться ошибки, заражения, посторонние материалы и перенаправления на чужие страницы." },
  { num: "06", title: "В экстренной ситуации непонятно, к кому обращаться", desc: "Хостинг отправляет к разработчику, разработчик — к владельцу домена, а компания теряет время и заявки, пока ищет ответственного." },
];

const included = [
  { num: "01", title: "Проверяем, что сайт работает", desc: "Следим, открывается ли сайт и не появилась ли на нём критическая ошибка." },
  { num: "02", title: "Создаём резервные копии", desc: "Регулярно сохраняем копии сайта, чтобы его можно было восстановить после ошибки, сбоя или заражения." },
  { num: "03", title: "Следим за сроком домена", desc: "Контролируем, до какой даты оплачен адрес сайта, и заранее напоминаем о необходимости продления." },
  { num: "04", title: "Контролируем безопасное соединение", desc: "Следим, чтобы посетители не видели предупреждение о том, что сайт небезопасен. Безопасное соединение сайта (SSL-сертификат)." },
  {
    num: "05",
    title: "Проверяем техническую основу сайта",
    desc: "Смотрим, не устарела ли система, на которой работает сайт. Если простое обновление можно выполнить безопасно, делаем его в рамках тарифа.",
    note: "Если для обновления потребуется переделывать сайт или программировать, предупредим об этом и отдельно оценим работы.",
  },
  { num: "06", title: "Выявляем риски безопасности", desc: "Обращаем внимание на технические проблемы, которые могут привести к заражению, взлому или неправильной работе сайта." },
  {
    num: "07",
    title: "Предупреждаем о важных изменениях",
    desc: "Сообщаем, если появились изменения, которые могут затронуть формы заявок, обработку персональных данных или обязательную информацию на сайте.",
    note: "Услуга не заменяет юридическое сопровождение и не гарантирует полное соответствие всей деятельности компании законодательству.",
  },
  {
    num: "08",
    title: "Вносим небольшие изменения",
    desc: "В течение года можно обратиться к нам, чтобы заменить телефон, адрес, цену, фотографию, несколько строк текста или разместить небольшую готовую новость.",
    note: "До 4 небольших изменений в год. Одно изменение — до 15 минут работы специалиста в существующей структуре сайта.",
  },
];

const compare = [
  {
    title: "Обычный хостинг",
    desc: "Это только место, где хранится сайт. Хостинг не следит за всей работой сайта, не проверяет его состояние и не вносит изменения.",
    items: [
      "предоставляет место для сайта",
      "не контролирует состояние сайта целиком",
      "не следит за актуальностью его системы",
      "не выполняет изменения",
      "не становится ответственным за сайт",
    ],
    muted: true,
  },
  {
    title: "Сайт под присмотром",
    desc: "У сайта появляется ответственная команда, которая контролирует его работу и предупреждает о возможных проблемах.",
    featured: true,
    items: [
      "проверяем, открывается ли сайт",
      "создаём резервные копии",
      "контролируем домен",
      "следим за безопасным соединением",
      "проверяем состояние сайта",
      "предупреждаем о рисках",
      "выполняем небольшие изменения",
    ],
    price: PRICE,
  },
  {
    title: "Полное обслуживание",
    desc: "Подходит сайтам, на которых регулярно появляются новые страницы, товары, функции и другие задачи.",
    items: [
      "постоянные изменения",
      "новые страницы и разделы",
      "добавление функций",
      "работа с каталогом",
      "доработка дизайна",
      "индивидуальный объём работ",
    ],
    muted: true,
  },
];

const fits = [
  "сайт нужен компании, но редко меняется",
  "на сайте размещены услуги, контакты или небольшой каталог",
  "через сайт клиенты знакомятся с компанией и оставляют обращения",
  "в компании нет своего технического специалиста",
  "никто регулярно не проверяет домен, резервные копии и работу сайта",
  "нужен ответственный, к которому можно обратиться при проблеме",
];

const notFits = [
  "это крупный интернет-магазин",
  "каталог товаров постоянно обновляется",
  "на сайте есть сложный личный кабинет",
  "сайт связан с 1С, системой продаж или складом",
  "от сайта напрямую зависит ежедневная работа компании",
  "на сайте постоянно ведётся разработка",
  "сайт уже заражён или не работает",
  "требуется круглосуточная поддержка",
];

const inPrice = [
  "проверка состояния сайта перед подключением",
  "регулярный контроль работы сайта",
  "создание резервных копий",
  "контроль срока домена",
  "контроль безопасного соединения",
  "проверка технической основы сайта",
  "простые безопасные обновления",
  "предупреждение о найденных проблемах",
  "до 4 небольших изменений в год",
  "информация о состоянии сайта",
];

const notInPrice = [
  "восстановление заражённого или неработающего сайта",
  "создание новых страниц и разделов",
  "добавление новых функций",
  "изменение дизайна или структуры",
  "массовое обновление каталога",
  "подключение сайта к 1С, системе продаж и другим программам",
  "исправление большого количества старых ошибок",
  "сложный перенос сайта",
  "платные программы и сервисы",
  "продление домена и платного сертификата безопасности",
  "круглосуточная поддержка",
];

const priceIncludes = [
  "один сайт",
  "технический контроль в течение года",
  "резервные копии",
  "контроль домена и безопасного соединения",
  "простые безопасные обновления",
  "до 4 небольших изменений",
];

const steps = [
  { num: "01", title: "Вы отправляете адрес сайта", desc: "Для первой проверки достаточно ссылки. Логины и пароли передавать не нужно." },
  { num: "02", title: "Мы проверяем сайт", desc: "Смотрим, открывается ли он, где размещён, не устарела ли его техническая основа и есть ли проблемы, которые нужно устранить." },
  {
    num: "03",
    title: "Сообщаем результат",
    desc: "Возможны три варианта:",
    list: [
      "сайт можно подключить",
      "сначала нужны исправления",
      "сайту требуется другой формат обслуживания",
    ],
  },
  { num: "04", title: "Заключаем договор", desc: "Фиксируем стоимость, срок, состав услуги и порядок согласования дополнительных работ." },
  { num: "05", title: "Берём сайт под контроль", desc: "Получаем необходимые доступы, создаём резервную копию и настраиваем регулярные проверки." },
];

const faq = [
  { q: "Как понять, подходит ли моему сайту этот тариф?", a: "Оставьте адрес сайта, и мы бесплатно проведём предварительную проверку. После этого скажем, можно ли подключить стандартный тариф или сначала потребуются отдельные работы." },
  { q: "Какие сайты можно подключить?", a: "Тариф подходит для корпоративных сайтов, сайтов-визиток и небольших каталогов, на которых нет постоянного потока изменений и сложных связей с другими программами компании." },
  { q: "Что делать, если сайт уже не работает или заражён?", a: "Сначала потребуется отдельная проверка и восстановление. После устранения проблем можно будет подключить сайт к годовому тарифу." },
  { q: "Хостинг входит в стоимость?", a: "Вариант размещения определим после проверки сайта. Его можно разместить у нас или оставить на текущем хостинге, если он соответствует необходимым требованиям." },
  { q: "Вы будете обновлять сайт?", a: "Мы выполняем простые и безопасные обновления, которые не нарушают работу сайта. Если обновление потребует программирования или серьёзной переделки, такие работы оценим отдельно." },
  { q: "Что входит в небольшие изменения?", a: "Например, замена телефона, адреса, цены, фотографии, нескольких строк текста или размещение небольшой готовой новости. В тариф входят до 4 таких изменений в год." },
  { q: "Оплата домена входит в тариф?", a: "Нет. Мы контролируем срок домена и напоминаем о продлении, но само продление оплачивается отдельно." },
  { q: "Вы гарантируете, что сайт не взломают?", a: "Абсолютную защиту гарантировать невозможно. Мы следим за состоянием сайта и выявляем проблемы, которые могут повысить риск заражения или взлома." },
  { q: "Это круглосуточная поддержка?", a: "Нет. Стандартный тариф не включает круглосуточную поддержку с гарантированным временем ответа. Для таких задач необходим индивидуальный формат обслуживания." },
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
  const pageRef = useRef<HTMLDivElement>(null);
  useSeoHead();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;
    return fixRussianLineBreaks(page);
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
    <div ref={pageRef} className="page-wrapper ss-page">
      <SiteHeader variant="seo" navLinks={navAnchors} />

      <main>
        {/* ═══ HERO ═══ */}
        <section className="dev-section ss-hero" id="hero">
          <div className="dev-section-inner ss-hero-grid">
            <FadeIn className="ss-hero-title-wrap">
              <p className="dev-section-tag">Техническое сопровождение сайтов</p>
              <h1 className="dev-heading ss-h1">
                Возьмём ваш сайт под технический контроль, даже если постоянные доработки ему не требуются
              </h1>
            </FadeIn>
            <div className="ss-hero-copy">
              <FadeIn>
                <p className="dev-text-lead">
                  Следим, чтобы сайт продолжал работать, важные данные не потерялись, а о возможных проблемах вы узнали до того, как они повлияют на клиентов и заявки.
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
                  <span className="ss-panel-title">Что находится под контролем</span>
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
              <p className="dev-section-tag">Почему это важно</p>
              <h2 className="dev-heading">О сайте обычно вспоминают, когда он уже перестал работать и начал терять клиентов</h2>
              <p className="dev-text-lead">
                Сегодня сайт может работать нормально, а завтра посетители увидят ошибку или предупреждение об опасности. Если за сайтом никто не следит, компания может узнать о проблеме только после того, как перестанут приходить заявки или начнут звонить клиенты.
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
            <FadeIn>
              <p className="ss-after-text">
                Пока сайт работает, кажется, что заниматься им не нужно. Но одна незамеченная проблема может привести к простою, потере заявок, данных и дополнительным расходам на срочное восстановление.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* ═══ WHAT'S INCLUDED ═══ */}
        <section className="dev-section" id="included">
          <div className="dev-section-inner">
            <FadeIn>
              <p className="dev-section-tag">Что мы контролируем</p>
              <h2 className="dev-heading">Следим за сайтом, чтобы вам не приходилось разбираться в технических вопросах</h2>
              <p className="dev-text-lead">Контролируем всё, что необходимо для стабильной работы сайта, и предупреждаем, если требуется ваше решение или отдельные работы.</p>
            </FadeIn>
            <div className="ss-grid ss-grid-2">
              {included.map((item, i) => (
                <FadeIn key={item.num} delay={i * 0.06}>
                  <div className="ss-card">
                    <span className="ss-card-num">{item.num}</span>
                    <h3 className="ss-card-title">{item.title}</h3>
                    <p className="ss-card-desc">{item.desc}</p>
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
              <p className="dev-section-tag">Какой формат выбрать</p>
              <h2 className="dev-heading">Чем «Сайт под присмотром» отличается от обычного хостинга и полного обслуживания</h2>
            </FadeIn>
            <div className="ss-compare-grid">
              {compare.map((c, i) => (
                <FadeIn key={c.title} delay={i * 0.1}>
                  <div className={`ss-compare-card${c.featured ? " ss-compare-card--featured" : ""}`}>
                    {c.featured && <span className="ss-badge">Рекомендуем</span>}
                    <h3 className="ss-compare-title">{c.title}</h3>
                    <p className="ss-card-desc">{c.desc}</p>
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
                Если сайту регулярно нужны новые страницы, функции, интеграции или обновление каталога, мы предложим полноценное обслуживание или индивидуальный тариф.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* ═══ FOR WHOM ═══ */}
        <section className="dev-section" id="for-whom">
          <div className="dev-section-inner">
            <FadeIn>
              <p className="dev-section-tag">Для кого</p>
              <h2 className="dev-heading">Подходит компаниям, у которых сайт работает, но отвечать за него некому</h2>
              <p className="dev-text-lead">Сайт используется в работе компании, на нём размещены услуги, контакты и формы заявок, но постоянного специалиста нет. Пока всё работает, о сайте не вспоминают, а при возникновении проблемы начинается срочный поиск того, кто сможет помочь.</p>
            </FadeIn>
            <div className="ss-two-col">
              <FadeIn>
                <div className="ss-card ss-card--full">
                  <h3 className="ss-col-title">Подходит, если:</h3>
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
                  <h3 className="ss-col-title">Потребуется другой формат, если:</h3>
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
                Если стандартный тариф не подходит, после проверки предложим предварительное восстановление, полноценное обслуживание или индивидуальный формат работы.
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
                  <h3 className="ss-col-title">В стоимость входит</h3>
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
                  <h3 className="ss-col-title">Отдельно оцениваются</h3>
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
                Если во время проверки обнаружатся серьёзные проблемы, которые необходимо устранить до подключения, мы отдельно оценим эти работы и заранее согласуем их с вами.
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
                      За эту стоимость у сайта появляется ответственная команда, которая следит за его работой, резервными копиями, доменом и возможными проблемами. Вам не придётся самостоятельно разбираться, что и когда необходимо проверять.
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
                      Сначала бесплатно посмотрим сайт и скажем, подходит ли ему этот формат. Если перед подключением потребуется восстановление или серьёзное обновление, отдельно предупредим об этом.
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
              <p className="dev-section-tag">Как начать</p>
              <h2 className="dev-heading">Сначала проверим сайт, а затем скажем, подходит ли ему этот формат</h2>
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
                Оставьте адрес сайта и контактные данные. Мы посмотрим его состояние и скажем, можно ли подключить стандартный тариф или сначала потребуется устранить проблемы.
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
