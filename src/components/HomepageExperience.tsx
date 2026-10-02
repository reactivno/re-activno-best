import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import TeamSection from "@/components/sections/TeamSection";
// import CtaSection from "@/components/sections/CtaSection"; // скрыто по просьбе клиента — вернуть вместе с блоком ниже
import polevoyCase from "@/assets/polevoy-agro-case.png.asset.json";
import dmtCase from "@/assets/dmt-industrial-recorders.png.asset.json";
import motorCase from "@/assets/motor-china-logistics.png.asset.json";
import "./HomepageExperience.css";

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const problems = [
  "Лидов недостаточно, и компания не может расти",
  "Стоимость клиента выше допустимой — канал не приносит прибыль",
  "Один источник работает, но второго стабильного канала нет",
  "Подрядчик выполняет задачи, но не предлагает стратегию",
  "Привычный канал перестал обеспечивать нужный объём продаж",
  "Конкуренты усиливают онлайн-продвижение быстрее вас",
];

const causes = [
  ["Экономика", "Каналы запускаются без понимания допустимой цены клиента"],
  ["Сайт", "Трафик приходит на страницы, которые не доводят посетителя до заявки"],
  ["Аналитика", "Непонятно, какой канал приносит прибыль, а какой расходует бюджет"],
  ["Система", "Контекст, поисковая оптимизация, сайт и продажи работают разрозненно"],
  ["Масштаб", "Нет последовательного плана: что запускать первым и при каких цифрах"],
];

const services = [
  { title: "Поисковая оптимизация", note: "Спрос из поиска", to: "/seo" },
  { title: "Контекстная реклама", note: "Управляемые заявки", to: "/context" },
  { title: "Разработка сайтов", note: "Конверсия трафика", to: "/development" },
  { title: "Сопровождение", note: "Сайт под присмотром", to: "/site-support" },
];

const steps = [
  ["Диагностика", "Разбираем цели, маржу, средний чек, текущие каналы, сайт и аналитику"],
  ["Экономика", "Определяем допустимую цену клиента и условия окупаемости"],
  ["Ограничение", "Находим одну точку, которая сильнее всего тормозит рост"],
  ["План роста", "Выбираем приоритетные каналы и конкретные шаги по сайту и рекламе"],
  ["Внедрение", "Настраиваем, измеряем и масштабируем то, что приносит прибыль"],
];

const projects = [
  {
    service: "Поисковая оптимизация",
    title: "Запчасти для сельскохозяйственной техники",
    image: polevoyCase.url,
    alt: "Сайт компании по продаже запчастей для сельскохозяйственной техники",
    metrics: [["18,7×", "рост трафика"], ["25×", "рост заявок"], ["150", "заявок после роста"]],
    to: "/seo/agro-machinery",
  },
  {
    service: "Контекстная реклама",
    title: "Производитель промышленных видеорегистраторов",
    image: dmtCase.url,
    alt: "Проект производителя промышленных видеорегистраторов",
    metrics: [["838", "заявок за год"], ["−75%", "стоимость лида"], ["1 745 ₽", "итоговый CPL"]],
    to: "/context",
  },
  {
    service: "Разработка сайта",
    title: "Мотор — доставка грузов из Китая",
    image: motorCase.url,
    alt: "Сайт компании Мотор по доставке грузов из Китая",
    metrics: [["B2B", "аудитория проекта"], ["Китай — Россия", "направление доставки"], ["с нуля", "разработка сайта"]],
    to: "/cases",
  },
];

const fitPoints = [
  "Есть цель расти и готовность принимать решения по цифрам",
  "Нужен окупаемый канал, а не просто трафик",
  "Планируете второй канал или выход в новые регионы",
  "Нужно привести в порядок сайт и аналитику",
];

const principles = [
  ["Сначала считаем", "До запуска оцениваем экономику канала"],
  ["Связываем систему", "Реклама, поиск, сайт и аналитика работают вместе"],
  ["Говорим прямо", "Если канал не окупится, не предлагаем его запускать"],
];

const SectionIntro = ({ label, title }: { label: string; title: string }) => (
  <motion.div
    className="hr-section-intro"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-80px" }}
    variants={reveal}
    transition={{ duration: 0.65 }}
  >
    <span className="hr-section-kicker">{label}</span>
    <h2>{title}</h2>
  </motion.div>
);

export default function HomepageExperience() {
  const openForm = () => {
    window.dispatchEvent(new CustomEvent("open-modal-form", {
      detail: { requestType: "система привлечения", buttonLabel: "Обсудить систему привлечения" },
    }));
    const trackedWindow = window as Window & { gtag?: (...args: unknown[]) => void };
    trackedWindow.gtag?.("event", "click_main_cta");
  };

  return (
    <>
      <section id="hero" className="hr-hero">
        <motion.div
          className="hr-hero-copy"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.p variants={reveal} className="hr-hero-meta">Контекст, поисковая оптимизация, сайты</motion.p>
          <h1>
            <motion.span variants={reveal}>Онлайн-</motion.span>
            <motion.span variants={reveal}>привлечение</motion.span>
            <motion.span variants={reveal}>клиентов</motion.span>
          </h1>
          <motion.div variants={reveal} className="hr-hero-bottom">
            <p>Выстраиваем управляемый маркетинг для производства, e-commerce и сферы услуг</p>
            <Button type="button" className="hr-pill-button" onClick={openForm}>Обсудить проект</Button>
          </motion.div>
        </motion.div>

        <motion.div
          className="hr-hero-visual"
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <motion.span className="hr-abstract-ring hr-abstract-ring--large" animate={{ rotate: 360 }} transition={{ duration: 32, repeat: Infinity, ease: "linear" }} />
          <motion.span className="hr-abstract-ring hr-abstract-ring--small" animate={{ rotate: -360 }} transition={{ duration: 24, repeat: Infinity, ease: "linear" }} />
          <svg className="hr-handshake" viewBox="0 0 240 140" fill="none" aria-hidden="true">
            <motion.g animate={{ x: [-34, 0, 0, 0, 0, -34], y: [0, 0, -5, 4, 0, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", times: [0, 0.3, 0.42, 0.54, 0.7, 1] }}>
              <path d="M8 86 L62 86 L92 64 Q104 56 114 64 L128 76" />
              <path d="M62 86 L84 104 Q92 110 100 104 L126 84" />
              <path d="M96 106 Q104 114 112 106 L130 90" />
            </motion.g>
            <motion.g className="hr-handshake-accent" animate={{ x: [34, 0, 0, 0, 0, 34], y: [0, 0, -5, 4, 0, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", times: [0, 0.3, 0.42, 0.54, 0.7, 1] }}>
              <path d="M232 86 L178 86 L150 66 Q138 58 126 66 L104 84" />
              <path d="M178 86 L150 108 Q142 114 134 108" />
            </motion.g>
          </svg>
        </motion.div>
        <div className="hr-hero-footer">
          <span>Экономика до запуска</span>
          <span>Результат в цифрах</span>
        </div>
      </section>

      <section id="problems" className="hr-problems hr-band">
        <SectionIntro label="Когда рост остановился" title="Реклама может работать, система — нет" />
        <div className="hr-problems-layout">
          <div className="hr-problem-list">
            {problems.map((problem, index) => (
              <motion.div
                key={problem}
                className="hr-problem-row"
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{problem}</p>
              </motion.div>
            ))}
          </div>
          <div className="hr-causes-panel">
            <p className="hr-panel-lead">Обычно дело не в одном канале, а в отсутствии системы</p>
            {causes.map(([title, description]) => (
              <div className="hr-cause" key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="hr-services hr-band">
        <div className="hr-services-title">
          <p>Что соединяем в одну систему</p>
          <h2>Не отдельные услуги<br />Один маршрут к прибыли</h2>
        </div>
        <div className="hr-service-list">
          {services.map((service) => (
            <Link key={service.title} to={service.to} className="hr-service-row">
              <span>{service.title}</span>
              <small>{service.note}</small>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M14 6l6 6-6 6" /></svg>
            </Link>
          ))}
        </div>
      </section>

      <section id="approach" className="hr-approach hr-band">
        <SectionIntro label="Как работаем" title="От неопределённости — к плану роста" />
        <div className="hr-steps">
          {steps.map(([title, description], index) => (
            <motion.article
              key={title}
              className="hr-step"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </motion.article>
          ))}
        </div>
        <div className="hr-approach-result">
          <strong>После первого разбора:</strong>
          <span>карта ситуации</span>
          <span>точка окупаемости</span>
          <span>главное ограничение</span>
          <span>сценарий роста</span>
        </div>
      </section>

      <section id="cases" className="hr-cases hr-band">
        <motion.h2
          className="hr-cases-title"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={reveal}
          transition={{ duration: 0.65 }}
        >
          Сначала результат
        </motion.h2>
        <div className="hr-projects">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              className="hr-project"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7 }}
            >
              <Link to={project.to} className="hr-project-image" aria-label={`Открыть проект: ${project.title}`}>
                <img src={project.image} alt={project.alt} loading={index === 0 ? "eager" : "lazy"} />
              </Link>
              <div className="hr-project-info">
                <p className="hr-project-service">{project.service}</p>
                <h3>{project.title}</h3>
                <div className="hr-project-metrics">
                  {project.metrics.map(([value, label]) => (
                    <div key={label}>
                      <strong>{value}</strong>
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
                <Link to={project.to} className="hr-text-link">Смотреть кейс <span aria-hidden="true">↗</span></Link>
              </div>
            </motion.article>
          ))}
        </div>
        <Link to="/cases" className="hr-all-cases">Все проекты <span aria-hidden="true">↗</span></Link>
      </section>

      <section id="for-whom" className="hr-fit hr-band">
        <SectionIntro label="Кому подходим" title="Компаниям, которым нужен рост с понятной экономикой" />
        <div className="hr-fit-layout">
          <div>
            <div className="hr-industries"><span>Производство</span><span>E-commerce</span><span>Сфера услуг</span></div>
            <p className="hr-fit-note">Если CRM, аналитика или сайт пока не готовы — начнём с фундамента, иначе рост будет неуправляемым</p>
          </div>
          <div className="hr-fit-list">
            {fitPoints.map((point) => <p key={point}>{point}</p>)}
          </div>
        </div>
      </section>

      <section id="trust" className="hr-principles hr-band">
        <p className="hr-principles-word" aria-hidden="true">Честно</p>
        <div className="hr-principles-content">
          <SectionIntro label="Принципы" title="Маркетинг без действий наугад" />
          <div className="hr-principles-list">
            {principles.map(([title, description]) => (
              <article key={title}><h3>{title}</h3><p>{description}</p></article>
            ))}
          </div>
        </div>
      </section>

      <TeamSection removeDots />
      {/* Блок с формой скрыт по просьбе клиента — вернуть: <CtaSection removeDots /> */}
      {/* <CtaSection removeDots /> */}
    </>
  );
}
