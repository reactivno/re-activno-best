import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart3,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Clock,
  FileText,
  GitBranch,
  Kanban,
  LineChart,
  MessageSquare,
  RefreshCw,
  Settings2,
  ShieldCheck,
  Smartphone,
  Target,
  TrendingUp,
  Wrench,
} from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { AnimatedSection, StaggerChildren, StaggerItem } from "@/components/AnimatedSection";
import { GlowOrb } from "@/components/LightEffects";
import BitrixForm from "@/components/BitrixForm";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  bitrixCases,
  bitrixFaq,
  bitrixHeroBullets,
  bitrixNavAnchors,
  bitrixServices,
  bitrixSolutions,
  bitrixWhyUs,
} from "@/data/bitrix24Data";

const heroBulletIcons = [
  <Clock key="0" size={20} strokeWidth={1.6} />,
  <GitBranch key="1" size={20} strokeWidth={1.6} />,
  <Settings2 key="2" size={20} strokeWidth={1.6} />,
  <TrendingUp key="3" size={20} strokeWidth={1.6} />,
];

const whyIcons = [
  <Briefcase key="0" size={26} strokeWidth={1.5} />,
  <LineChart key="1" size={26} strokeWidth={1.5} />,
  <ShieldCheck key="2" size={26} strokeWidth={1.5} />,
  <BarChart3 key="3" size={26} strokeWidth={1.5} />,
];

const solutionIcons = [
  <MessageSquare key="0" size={24} strokeWidth={1.5} />,
  <Target key="1" size={24} strokeWidth={1.5} />,
  <RefreshCw key="2" size={24} strokeWidth={1.5} />,
  <BarChart3 key="3" size={24} strokeWidth={1.5} />,
  <FileText key="4" size={24} strokeWidth={1.5} />,
  <BookOpen key="5" size={24} strokeWidth={1.5} />,
  <Smartphone key="6" size={24} strokeWidth={1.5} />,
  <Kanban key="7" size={24} strokeWidth={1.5} />,
];

const serviceIcons = [
  <Settings2 key="0" size={24} strokeWidth={1.5} />,
  <GitBranch key="1" size={24} strokeWidth={1.5} />,
  <Wrench key="2" size={24} strokeWidth={1.5} />,
  <CheckCircle2 key="3" size={24} strokeWidth={1.5} />,
];

export default function Bitrix24Page() {
  const [modalOpen, setModalOpen] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = "Внедрение и сопровождение Битрикс24 под ключ | Re:activno";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute(
        "content",
        "Внедрение, автоматизация и сопровождение Битрикс24 под ключ от Re:activno. Бесплатный экспресс-аудит процессов, интеграция с сайтом, телефонией и 1С."
      );
    }
  }, []);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        setModalOpen(false);
      }
    };
    if (modalOpen) document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, [modalOpen]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="page-wrapper seo-page">
      <SiteHeader variant="seo" navLinks={bitrixNavAnchors} />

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
              <button className="modal-close" onClick={() => setModalOpen(false)} aria-label="Закрыть">
                ✕
              </button>
              <h3 className="modal-heading">
                Бесплатный аудит <span className="gradient-text">Битрикс24</span>
              </h3>
              <p className="modal-subtitle">
                Разберём процессы продаж, покажем точки потерь и составим план внедрения
              </p>
              <BitrixForm
                src="https://cdn-ru.bitrix24.ru/b2952919/crm/form/loader_150.js"
                data="inline/150/phobwd"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* 1. Hero */}
        <section className="seo-hero section-padding section-relative" id="hero">
          <GlowOrb color="28 100% 50%" size={800} position="center-right" />
          <div className="section-inner">
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Внедрение и сопровождение Битрикс24</span>
              </div>
            </AnimatedSection>
            <AnimatedSection>
              <h1 className="seo-hero-title">
                Внедрение и сопровождение <span className="gradient-text">Битрикс24</span> под ключ
              </h1>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <p className="text-sub" style={{ marginBottom: "2rem", maxWidth: "52rem" }}>
                Оставьте заявку на бесплатный экспресс-аудит, чтобы увидеть, где бизнес теряет заявки и время,
                и получить понятный план автоматизации продаж в Битрикс24.
              </p>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div className="hero-features-grid" style={{ marginBottom: "2rem" }}>
                {bitrixHeroBullets.map((item, i) => (
                  <motion.div
                    key={i}
                    className="hero-feature-card"
                    whileHover={{ y: -4, borderColor: "hsl(28, 100%, 50%)" }}
                  >
                    <span className="hero-feature-icon-svg">{heroBulletIcons[i]}</span>
                    <p className="hero-feature-text">{item}</p>
                  </motion.div>
                ))}
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.25}>
              <div className="hero-actions" style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
                <button type="button" onClick={() => setModalOpen(true)} className="cta-button">
                  Получить бесплатный аудит →
                </button>
                <button type="button" onClick={() => scrollTo("cases")} className="btn-secondary">
                  Смотреть сценарии и кейсы
                </button>
              </div>
            </AnimatedSection>
          </div>
        </section>

        {/* 2. Почему выбирают нас */}
        <section className="section-padding section-relative" id="why">
          <div className="section-inner">
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Подход Re:activno</span>
              </div>
              <h2 className="section-heading">
                Почему выбирают <span className="gradient-text">нас</span>
              </h2>
            </AnimatedSection>
            <StaggerChildren className="problems-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {bitrixWhyUs.map((item, i) => (
                <StaggerItem key={i}>
                  <div className="glass-card card-padding" style={{ height: "100%" }}>
                    <div className="problem-icon-svg">{whyIcons[i]}</div>
                    <h3 className="card-title">{item.title}</h3>
                    <p className="card-desc">{item.desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerChildren>
          </div>
        </section>

        {/* 3. Кейсы / Отраслевые сценарии */}
        <section className="section-padding section-relative" id="cases">
          <div className="section-inner">
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Отраслевые сценарии</span>
              </div>
              <h2 className="section-heading">
                Кейсы и результаты <span className="gradient-text">внедрения</span>
              </h2>
            </AnimatedSection>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                gap: "1.5rem",
              }}
            >
              {bitrixCases.map((c, i) => (
                <AnimatedSection key={i} delay={i * 0.05}>
                  <div className="glass-card card-padding" style={{ height: "100%", display: "flex", flexDirection: "column" }}>
                    <div className="case-header">
                      <span className="case-label">Сценарий {i + 1}</span>
                      <div className="case-divider" />
                    </div>
                    <h3 className="case-title" style={{ marginBottom: "0.75rem" }}>{c.industry}</h3>
                    <p className="case-block-label">Что сделали:</p>
                    <p className="case-task" style={{ marginBottom: "1rem" }}>{c.whatWeDid}</p>
                    <p className="case-block-label" style={{ marginBottom: "0.5rem" }}>Результат:</p>
                    <ul className="case-actions-list" style={{ marginBottom: "1.25rem", flex: 1 }}>
                      {c.results.map((r, j) => (
                        <li key={j} className="case-action">
                          <span className="case-action-arrow">→</span>
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => setModalOpen(true)}
                      className="btn-secondary"
                      style={{ alignSelf: "flex-start" }}
                    >
                      Хотим такой же результат
                    </button>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Услуги и стоимость */}
        <section className="section-padding section-relative" id="services">
          <div className="section-inner">
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Форматы работы</span>
              </div>
              <h2 className="section-heading">
                Наши услуги по <span className="gradient-text">Битрикс24</span>
              </h2>
            </AnimatedSection>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "1.5rem",
              }}
            >
              {bitrixServices.map((s, i) => (
                <AnimatedSection key={i} delay={i * 0.06}>
                  <div className="glass-card card-padding" style={{ height: "100%", display: "flex", flexDirection: "column" }}>
                    <div className="problem-icon-svg">{serviceIcons[i]}</div>
                    <h3 className="card-title">{s.title}</h3>
                    <p className="card-desc" style={{ flex: 1, marginBottom: "1.25rem" }}>{s.desc}</p>
                    <div style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "1rem", color: "hsl(var(--primary))" }}>
                      {s.price}
                    </div>
                    <button type="button" onClick={() => setModalOpen(true)} className="cta-button" style={{ width: "100%" }}>
                      {s.cta}
                    </button>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Решения (Боли -> Решение -> Результат) */}
        <section className="section-padding section-relative" id="solutions">
          <div className="section-inner">
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Типовые задачи</span>
              </div>
              <h2 className="section-heading">
                Какие проблемы решает <span className="gradient-text">Битрикс24</span>
              </h2>
            </AnimatedSection>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                gap: "1.5rem",
              }}
            >
              {bitrixSolutions.map((item, i) => (
                <AnimatedSection key={i} delay={(i % 4) * 0.05}>
                  <div className="glass-card card-padding" style={{ height: "100%", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                    <div className="problem-icon-svg">{solutionIcons[i]}</div>
                    <h3 className="card-title">{item.problem}</h3>
                    <p className="card-desc">{item.context}</p>
                    <p className="card-desc">
                      <strong>Решение:</strong> {item.solution}
                    </p>
                    <p className="card-desc" style={{ marginTop: "auto", color: "hsl(var(--primary))", fontWeight: 500 }}>
                      {item.result}
                    </p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* 6. FAQ */}
        <section className="section-padding section-relative" id="faq">
          <div className="section-inner">
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Частые вопросы</span>
              </div>
              <h2 className="section-heading">
                Вопросы о внедрении <span className="gradient-text">Битрикс24</span>
              </h2>
            </AnimatedSection>
            <Accordion type="single" collapsible className="faq-accordion">
              {bitrixFaq.map((item, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="faq-item">
                  <AccordionTrigger className="faq-trigger">{item.q}</AccordionTrigger>
                  <AccordionContent className="faq-content">{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* 7. CTA / Аудит */}
        <section className="section-padding section-relative" id="audit">
          <div className="section-inner">
            <AnimatedSection>
              <div className="section-label">
                <div className="section-label-line" />
                <span className="section-label-text">Старт проекта</span>
              </div>
              <h2 className="section-heading">
                Запишитесь на бесплатный <span className="gradient-text">экспресс-аудит</span>
              </h2>
              <p className="text-sub" style={{ maxWidth: "46rem", marginBottom: "2rem" }}>
                Покажем, как связать сайт, рекламу, телефонию и отдел продаж в единую систему Битрикс24
                и какие задачи дадут быстрый рост конверсии.
              </p>
              <div className="glass-card card-padding" style={{ maxWidth: "42rem" }}>
                <BitrixForm
                  src="https://cdn-ru.bitrix24.ru/b2952919/crm/form/loader_150.js"
                  data="inline/150/phobwd"
                />
              </div>
            </AnimatedSection>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}