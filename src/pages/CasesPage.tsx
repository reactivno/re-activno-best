import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { AnimatedSection } from "@/components/AnimatedSection";
import { GlowOrb } from "@/components/LightEffects";
import BitrixForm from "@/components/BitrixForm";
const lumferImg = { url: "/images/cases/lumfer.jpg" };
const artmariImg = { url: "/images/cases/frtmari.jpg" };
const gaoksaImg = { url: "/images/cases/gaoksa.jpg" };
const svetocenterImg = { url: "/images/cases/svetocenter.jpg" };
const diamareImg = { url: "/images/cases/diamare.png" };
const sokruzImg = { url: "/images/cases/sokruz.jpg" };
const kmkImg = { url: "/images/cases/kmk.jpg" };
const chinaCargoImg = { url: "/images/cases/china-cargo.jpg" };
const hpShowImg = { url: "/images/cases/hp-show.jpg" };

const projects = [
  {
    name: "Мотор",
    direction: "Разработка сайта для компании по доставке грузов из Китая",
    task: "Привлечь B2B-клиентов на официальную доставку грузов из Китая и увеличить конверсию в заявки на расчёт стоимости.",
    url: "xn----7sbhiqhe9d9e.xn--p1ai",
    image: chinaCargoImg.url,
    accent: "200 90% 55%",
  },
  {
    name: "HP-Show",
    direction: "Разработка сайта продюсерского центра шоу-программ",
    task: "Показать масштаб шоу-программ и увеличить количество заявок на организацию мероприятий.",
    url: "hp-show.ru",
    image: hpShowImg.url,
    accent: "320 85% 58%",
  },
  {
    name: "LumFer",
    direction: "Разработка корпоративного сайта для производителя профильных систем",
    task: "Увеличить конверсию сайта и повысить узнаваемость бренда среди дилеров и монтажников натяжных потолков.",
    url: "lumfer.ru",
    image: lumferImg.url,
    accent: "28 100% 50%",
  },
  {
    name: "Артмари",
    direction: "Разработка сайта стоматологической клиники с онлайн-записью",
    task: "Увеличить конверсию в онлайн-запись на приём и повысить доверие к клинике через сайт.",
    url: "artmari-stom.ru",
    image: artmariImg.url,
    accent: "200 90% 55%",
  },
  {
    name: "Gaoksa",
    direction: "Разработка каталога для оптового производителя туристических товаров",
    task: "Увеличить конверсию каталога и органический трафик для оптового производителя товаров для туризма.",
    url: "gaoksa.ru",
    image: gaoksaImg.url,
    accent: "150 70% 45%",
  },
  {
    name: "Светоцентр",
    direction: "Разработка интернет-магазина светотехники с интеграцией 1С",
    task: "Увеличить конверсию интернет-магазина и автоматизировать обработку заказов через интеграцию с 1С.",
    url: "svetocenter.ru",
    image: svetocenterImg.url,
    accent: "45 100% 55%",
  },
  {
    name: "DIAMARE",
    direction: "Разработка ювелирного интернет-магазина — розница и опт на одном ядре",
    task: "Увеличить конверсию и запустить розничный и оптовый интернет-магазин ювелирных изделий на одном ядре.",
    url: "diamare.ru",
    image: diamareImg.url,
    accent: "320 70% 55%",
  },
  {
    name: "Сокруз",
    direction: "Разработка B2B-сайта для производителя мебели",
    task: "Увеличить конверсию сайта для оптовых продаж и упростить администрирование каталога.",
    url: "sokruz.ru",
    image: sokruzImg.url,
    accent: "20 80% 50%",
  },
  {
    name: "КМК-Сервис",
    direction: "Разработка корпоративного сайта сервисной компании",
    task: "Увеличить конверсию в заявки и повысить доверие к компании через корпоративный сайт.",
    url: "kmk-servis.ru",
    image: kmkImg.url,
    accent: "210 80% 55%",
  },
  {
    name: "Быстромебель",
    direction: "Разработка сайта-каталога мебельной компании с CRM-интеграцией",
    task: "Увеличить конверсию сайта-каталога и интегрировать с CRM для автоматизации продаж.",
    url: "xn--90aalb4acnpik1hva.xn--p1ai",
    image: sokruzImg.url,
    accent: "28 100% 50%",
  },
];


type Project = typeof projects[0];

function CaseFullScreen({ p, index }: { p: Project; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.15, 1.05, 1.15]);
  const textY = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);

  return (
    <section
      ref={ref}
      className="case-fullscreen"
      style={{ ["--case-accent" as string]: p.accent }}
    >
      <motion.div className="case-fs-bg" style={{ y, scale }}>
        <img src={p.image} alt={p.name} loading={index === 0 ? "eager" : "lazy"} />
      </motion.div>
      <div className="case-fs-overlay" />
      <div className="case-fs-grain" />

      <motion.div className="case-fs-content" style={{ y: textY }}>
        <div className="case-fs-inner">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-150px" }}
            transition={{ duration: 0.7 }}
            className="case-fs-direction"
          >
            <span className="case-fs-num">{String(index + 1).padStart(2, "0")}</span>
            <span className="case-fs-direction-text">{p.direction}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-150px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="case-fs-title"
          >
            {p.name}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-150px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="case-fs-task"
          >
            {p.task}
          </motion.p>

          <motion.a
            href={`https://${p.url}`}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.7 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-150px" }}
            transition={{ duration: 0.5, delay: 0.4 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="case-fs-arrow"
            aria-label={`Открыть ${p.url}`}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}

const CasesPage = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  return (
    <div className="page-wrapper">
      <SiteHeader variant="subpage" />

      <main>
        {/* Hero intro */}
        <section className="section-relative site-hero" style={{ padding: "10rem 1rem 4rem" }}>
          <GlowOrb color="28 100% 50%" size={800} position="center-right" />
          <div style={{ maxWidth: "1440px", margin: "0 auto" }}>
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Портфолио</span>
              </div>
              <h1 className="heading-lg">
                Наши <span className="gradient-text">проекты</span>
              </h1>
              <p className="text-sub" style={{ maxWidth: "640px" }}>
                Разработка, продвижение и комплексный digital-маркетинг для компаний разных отраслей.
              </p>
            </AnimatedSection>
          </div>
        </section>

        {/* Fullscreen cases */}
        <div className="case-fs-stack">
          {projects.map((p, i) => (
            <CaseFullScreen key={p.name} p={p} index={i} />
          ))}
        </div>

        {/* CTA */}
        <section className="section-padding section-alt-bg section-relative">
          <GlowOrb color="28 100% 50%" size={600} position="center" />
          <div className="section-inner" style={{ maxWidth: "48rem", textAlign: "center" }}>
            <AnimatedSection>
              <h2 className="heading-lg">
                Хотите <span className="gradient-text">такой же результат?</span>
              </h2>
              <p className="text-sub" style={{ marginBottom: "2rem", marginLeft: "auto", marginRight: "auto" }}>
                Давайте обсудим ваш проект и найдём лучшее решение.
              </p>
              <motion.button
                onClick={() => setModalOpen(true)}
                className="btn-primary"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                Обсудить проект <span className="animate-bounce-arrow">→</span>
              </motion.button>
            </AnimatedSection>
          </div>
        </section>
      </main>

      <SiteFooter />

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <motion.div
              ref={modalRef}
              className="modal-card"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25 }}
            >
              <button className="modal-close" onClick={() => setModalOpen(false)} aria-label="Закрыть">✕</button>
              <h3 className="modal-heading">Обсудить <span className="gradient-text">ваш проект</span></h3>
              <p className="modal-subtitle">Покажем, где теряются деньги и что реально окупится.</p>
              <BitrixForm src="https://cdn-ru.bitrix24.ru/b2952919/crm/form/loader_150.js" data="inline/150/phobwd" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CasesPage;
