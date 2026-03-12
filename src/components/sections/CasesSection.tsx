import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { AnimatedSection } from "../AnimatedSection";
import { GlowOrb } from "../LightEffects";

const cases = [
  {
    context: "Производство видеорегистраторов",
    task: "Основной источник клиентов — выставки. Нужен управляемый digital-канал.",
    diagnosis: "Каналы были запущены, но стратегия и распределение бюджета не сходились по экономике.",
    actions: ["Доработали сайт под трафик", "Перестроили стратегию каналов", "Перераспределили бюджет по экономике"],
    result: "Снизили бюджет в 1,5 раза при сохранении объёма, затем масштабировали до целевых показателей",
    metrics: { before: "Бюджет ×1.5 на тот же результат", after: "−33% расходы, рост лидов до KPI" },
  },
  {
    context: "Аренда кабинок",
    task: "Работали только с Авито, считали бизнес сезонным.",
    diagnosis: "С Авито приходили мелкие клиенты. Крупные уходили к конкурентам с сайтами.",
    actions: ["Внедрили сквозную аналитику и коллтрекинг", "Настроили рекламу по экономике", "Запустили кампании вне сезона"],
    result: "Появились крупные клиенты и заявки вне сезонного периода",
    metrics: { before: "Только Авито, сезонность", after: "Крупные клиенты круглый год" },
  },
  {
    context: "Производство медодежды (SEO)",
    task: "Пришли за SEO, был «красивый» сайт.",
    diagnosis: "Сайт технически не готов к SEO: неправильная структура каталога, отсутствие посадочных страниц.",
    actions: ["Переделали структуру каталога", "Доработали функционал", "Подготовили платформу к масштабированию SEO"],
    result: "Сайт переведён из «красивого» в «готовый к росту трафика»",
    metrics: { before: "0 органического трафика", after: "Платформа готова к SEO-росту" },
  },
  {
    context: "Интернет-магазин мебели",
    task: "Контекстная реклама не окупалась, высокая стоимость заявки.",
    diagnosis: "Посадочные страницы не соответствовали запросам, конверсия была ниже 1%.",
    actions: ["Переработали посадочные под ключевые запросы", "Настроили A/B-тестирование", "Оптимизировали ставки по экономике"],
    result: "Стоимость заявки снизилась в 2,5 раза, конверсия выросла до 3,8%",
    metrics: { before: "CPL 3 200 ₽, CR 0.9%", after: "CPL 1 280 ₽, CR 3.8%" },
  },
  {
    context: "Стоматологическая клиника",
    task: "Нужен стабильный поток первичных пациентов из интернета.",
    diagnosis: "Сайт не адаптирован под мобильные, реклама вела на главную страницу.",
    actions: ["Сделали мобильную версию", "Создали отдельные лендинги под услуги", "Настроили коллтрекинг"],
    result: "Поток первичных пациентов вырос в 3 раза за 4 месяца",
    metrics: { before: "12 заявок/мес", after: "38 заявок/мес" },
  },
  {
    context: "Оптовая компания стройматериалов",
    task: "Продажи шли только через менеджеров, digital-канал отсутствовал.",
    diagnosis: "Не было сайта с каталогом, клиенты не могли найти компанию в поиске.",
    actions: ["Разработали каталог с фильтрацией", "Запустили SEO-продвижение", "Настроили контекстную рекламу"],
    result: "Digital-канал стал приносить 30% от общего объёма заявок",
    metrics: { before: "0 заявок из интернета", after: "30% заявок из digital" },
  },
  {
    context: "Сеть автосервисов",
    task: "Реклама работала, но непонятно какие каналы окупаются.",
    diagnosis: "Не было сквозной аналитики, бюджет распределялся интуитивно.",
    actions: ["Внедрили сквозную аналитику", "Связали CRM с рекламными кабинетами", "Перераспределили бюджет по данным"],
    result: "При том же бюджете количество записей выросло на 45%",
    metrics: { before: "Бюджет вслепую", after: "+45% записей, тот же бюджет" },
  },
  {
    context: "Производство упаковки",
    task: "SEO не давало результатов, подрядчик менялся 3 раза.",
    diagnosis: "Техническое состояние сайта блокировало индексацию, контент дублировался.",
    actions: ["Провели технический аудит", "Устранили ошибки индексации", "Создали уникальный контент под запросы"],
    result: "Органический трафик вырос в 4 раза за 6 месяцев",
    metrics: { before: "800 визитов/мес", after: "3 200 визитов/мес" },
  },
  {
    context: "Логистическая компания",
    task: "Нужно выйти в новые регионы через интернет.",
    diagnosis: "Сайт не был оптимизирован под региональные запросы, реклама шла только на Москву.",
    actions: ["Создали региональные поддомены", "Настроили гео-таргетинг в рекламе", "Оптимизировали под локальные запросы"],
    result: "Запущены 5 новых регионов, заявки пошли в первый месяц",
    metrics: { before: "1 регион", after: "6 регионов, +120 заявок/мес" },
  },
  {
    context: "Франшиза фитнес-студий",
    task: "Каждая точка запускала рекламу сама, результаты были нестабильны.",
    diagnosis: "Отсутствовала единая система управления, каждый филиал тратил по-своему.",
    actions: ["Централизовали управление рекламой", "Создали шаблоны лендингов", "Внедрили единую аналитику"],
    result: "Средняя стоимость лида снизилась на 40% по всей сети",
    metrics: { before: "CPL разный по точкам", after: "−40% CPL, единая система" },
  },
  {
    context: "Корпоративный мерч и бизнес-подарки (Москва)",
    task: "Остановить спад SEO-трафика, увеличить коммерческий трафик и заявки минимум на 30%.",
    diagnosis: "Технические страницы в индексе, ошибки 404, неоптимизированные метатеги, медленная загрузка на 1С-Битрикс, отсутствие UTM-меток.",
    actions: ["Провели техническую оптимизацию и доработали robots.txt", "Оптимизировали метатеги для 130 разделов и карточек товаров", "Очистили индекс от страниц с ошибками 404 и обновили sitemap.xml", "Начали работу с ссылочной массой и подготовили llms.txt"],
    result: "Органический трафик вырос на 26%, заявки из поиска увеличились на 28%, запросы в ТОП-3 выросли на 39 позиций",
    metrics: { before: "20 837 визитов, 232 заявки, 156 в ТОП-3", after: "26 400 визитов, 298 заявок, 195 в ТОП-3" },
  },
];

function CaseCard({ c, index }: { c: typeof cases[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="glass-card case-card case-carousel-card"
    >
      <div className="card-padding">
        <div className="case-header">
          <span className="case-label">Кейс {index + 1}</span>
          <div className="case-divider" />
        </div>
        <h3 className="case-title">{c.context}</h3>
        <p className="case-task">{c.task}</p>
        <div style={{ marginBottom: "1.25rem" }}>
          <p className="case-block-label">Что нашли:</p>
          <p className="case-task">{c.diagnosis}</p>
        </div>
        <div style={{ marginBottom: "1.25rem" }}>
          <p className="case-block-label" style={{ marginBottom: "0.5rem" }}>Что сделали:</p>
          <ul className="case-actions-list">
            {c.actions.map((a, i) => (
              <li key={i} className="case-action">
                <span className="case-action-arrow">→</span>
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="metrics-grid">
          <div className="metric-before">
            <p className="metric-label metric-label-before">Было</p>
            <p className="metric-value">{c.metrics.before}</p>
          </div>
          <div className="metric-after">
            <p className="metric-label metric-label-after">Стало</p>
            <p className="metric-value">{c.metrics.after}</p>
          </div>
        </div>
        <div className="case-result-box">
          <p className="case-block-label">Результат:</p>
          <p className="case-result-text">{c.result}</p>
        </div>
      </div>
    </motion.div>
  );
}

const NavArrows = ({ onLeft, onRight }: { onLeft: () => void; onRight: () => void }) => (
  <div className="cases-nav-arrows">
    <button className="cases-arrow" onClick={onLeft} aria-label="Назад">←</button>
    <button className="cases-arrow" onClick={onRight} aria-label="Вперёд">→</button>
  </div>
);

const CasesSection = () => {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;
    const cardWidth = el.querySelector(".case-carousel-card")?.clientWidth || el.clientWidth * 0.3;
    const gap = 24;
    const step = cardWidth + gap;

    if (dir === "right") {
      // If near end, loop to start
      if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 20) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: step, behavior: "smooth" });
      }
    } else {
      // If at start, loop to end
      if (el.scrollLeft < 20) {
        el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
      } else {
        el.scrollBy({ left: -step, behavior: "smooth" });
      }
    }
  };

  const onLeft = () => scroll("left");
  const onRight = () => scroll("right");

  return (
    <section id="cases" className="section-padding section-alt-bg section-relative">
      <GlowOrb color="28 100% 50%" size={500} position="top-left" />
      <div className="section-inner">
        <AnimatedSection>
          <div className="section-label">
            <div className="section-label-line" />
            <span className="section-label-text">Кейсы</span>
          </div>
        </AnimatedSection>
        <AnimatedSection>
          <div className="cases-header-row">
            <h2 className="heading-lg">Как это работает <span className="gradient-text">на практике</span></h2>
            <NavArrows onLeft={onLeft} onRight={onRight} />
          </div>
        </AnimatedSection>
        <div
          className="cases-carousel-track"
          ref={trackRef}
        >
          {cases.map((c, i) => (
            <CaseCard key={i} c={c} index={i} />
          ))}
        </div>
        <div className="cases-bottom-arrows">
          <NavArrows onLeft={onLeft} onRight={onRight} />
        </div>
      </div>
    </section>
  );
};

export default CasesSection;
