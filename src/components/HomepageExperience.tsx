import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import TeamSection from "@/components/sections/TeamSection";
import CtaSection from "@/components/sections/CtaSection";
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
  ["Экономика", "Каналы запускаются без понимания допустимой цены клиента."],
  ["Сайт", "Трафик приходит на страницы, которые не доводят посетителя до заявки."],
  ["Аналитика", "Непонятно, какой канал приносит прибыль, а какой расходует бюджет."],
  ["Система", "Контекст, поисковая оптимизация, сайт и продажи работают разрозненно."],
  ["Масштаб", "Нет последовательного плана: что запускать первым и при каких цифрах."],
];

const services = [
  { title: "Поисковая оптимизация", note: "Спрос из поиска", to: "/seo" },
  { title: "Контекстная реклама", note: "Управляемые заявки", to: "/context" },
  { title: "Разработка сайтов", note: "Конверсия трафика", to: "/development" },
  { title: "Сопровождение", note: "Сайт под присмотром", to: "/site-support" },
];

const steps = [
  ["Диагностика", "Разбираем цели, маржу, средний чек, текущие каналы, сайт и аналитику."],
  ["Экономика", "Определяем допустимую цену клиента и условия окупаемости."],
  ["Ограничение", "Находим одну точку, которая сильнее всего тормозит рост."],
  ["План роста", "Выбираем приоритетные каналы и конкретные шаги по сайту и рекламе."],
  ["Внедрение", "Настраиваем, измеряем и масштабируем то, что приносит прибыль."],
];

const projects = [
  {
    service: "Поисковая оптимизация",
    title: "Запчасти для сельскохозяйственной техники",
    image: "/images/cases/gaoksa-home.png",
    alt: "Сайт компании по продаже запчастей для сельскохозяйственной техники",
    metrics: [["18,7×", "рост трафика"], ["25×", "рост заявок"], ["150", "заявок после роста"]],
    to: "/seo/agro-machinery",
  },
  {
    service: "Контекстная реклама",
    title: "Производитель промышленных видеорегистраторов",
    image: "/images/cases/dmt.webp",
    alt: "Проект производителя промышленных видеорегистраторов",
    metrics: [["838", "заявок за год"], ["−75%", "стоимость лида"], ["1 745 ₽", "итоговый CPL"]],
    to: "/context",
  },
  {
    service: "Контекстная реклама",
    title: "Производство мебельных опор и каркасов",
    image: "/images/cases/kmk.jpg",
    alt: "Проект производителя мебельных опор и каркасов",
    metrics: [["164", "B2B-заявки"], ["1 286 ₽", "стоимость лида"], ["с нуля", "запуск канала"]],
    to: "/context",
  },
];

const fitPoints = [
  "Есть цель расти и готовность принимать решения по цифрам",
  "Нужен окупаемый канал, а не просто трафик",
  "Планируете второй канал или выход в новые регионы",
  "Нужно привести в порядок сайт и аналитику",
];

const principles = [
  ["Сначала считаем", "До запуска оцениваем экономику канала."],
  ["Связываем систему", "Реклама, поиск, сайт и аналитика работают вместе."],
  ["Говорим прямо", "Если канал не окупится, не предлагаем его запускать."],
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
      detail: { requestType: "модель привлечения", buttonLabel: "Обсудить модель привлечения" },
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
          <motion.p variants={reveal} className="hr-hero-meta">Контекст · поисковая оптимизация · сайты</motion.p>
          <h1>
            <motion.span variants={reveal}>Онлайн-</motion.span>
            <motion.span variants={reveal}>привлечение</motion.span>
            <motion.span variants={reveal}>клиентов</motion.span>
          </h1>
          <motion.div variants={reveal} className="hr-hero-bottom">
            <p>Выстраиваем управляемый маркетинг для производства, e-commerce и сферы услуг.</p>
            <Button type="button" className="hr-pill-button" onClick={openForm}>Обсудить проект</Button>
          </motion.div>
        </motion.div>

        <motion.div
          className="hr-hero-visual"
          initial={{ opacity: 0, rotate: 5, scale: 0.92 }}
          animate={{ opacity: 1, rotate: -3, scale: 1 }}
          transition={{ duration: 1, delay: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <img src="/images/cases/lumfer-hero.png" alt="Проект сайта LumFer" />
        </motion.div>
        <div className="hr-hero-footer">
          <span>Экономика до запуска</span>
          <span>Результат в цифрах</span>
        </div>
      </section>

      <section id="problems" className="hr-problems hr-band">
        <SectionIntro label="Когда рост остановился" title="Реклама может работать. Модель — нет." />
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
            <p className="hr-panel-lead">Обычно дело не в одном канале, а в отсутствии системы.</p>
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
          <h2>Не отдельные услуги.<br />Один маршрут к прибыли.</h2>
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
        <SectionIntro label="Как работаем" title="От неопределённости — к плану роста." />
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
        <SectionIntro label="Выбранные проекты" title="Сначала — результат. Детали — внутри кейса." />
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
        <SectionIntro label="Кому подходим" title="Компаниям, которым нужен рост с понятной экономикой." />
        <div className="hr-fit-layout">
          <div>
            <div className="hr-industries"><span>Производство</span><span>E-commerce</span><span>Сфера услуг</span></div>
            <p className="hr-fit-note">Если CRM, аналитика или сайт пока не готовы — начнём с фундамента. Иначе рост будет неуправляемым.</p>
          </div>
          <div className="hr-fit-list">
            {fitPoints.map((point) => <p key={point}>{point}</p>)}
          </div>
        </div>
      </section>

      <section id="trust" className="hr-principles hr-band">
        <p className="hr-principles-word" aria-hidden="true">Честно</p>
        <div className="hr-principles-content">
          <SectionIntro label="Принципы" title="Маркетинг без действий наугад." />
          <div className="hr-principles-list">
            {principles.map(([title, description]) => (
              <article key={title}><h3>{title}</h3><p>{description}</p></article>
            ))}
          </div>
        </div>
      </section>

      <TeamSection />
      <CtaSection />
    </>
  );
}