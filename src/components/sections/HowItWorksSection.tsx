import { AnimatedSection } from "../AnimatedSection";
import { GlowOrb } from "../LightEffects";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    title: "Диагностика",
    desc: "Разбираем цели, маржу, средний чек, текущие каналы, сайт и аналитику.",
    result: "Вы видите реальную картину — где теряются деньги и где точка роста.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/>
        <circle cx="24" cy="24" r="14" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeDasharray="4 3"/>
        <circle cx="24" cy="24" r="6" stroke="hsl(28,100%,50%)" strokeWidth="2"/>
        <circle cx="24" cy="24" r="2" fill="hsl(28,100%,50%)"/>
      </svg>
    ),
  },
  {
    title: "Экономика каналов",
    desc: "Определяем допустимую цену клиента и условия окупаемости.",
    result: "Вы получаете цифры, при которых продвижение приносит прибыль, а не просто «лиды».",
    icon: (
      <svg viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/>
        <path d="M12 34L18 26L24 30L30 18L36 14" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="36" cy="14" r="2.5" fill="hsl(28,100%,50%)"/>
      </svg>
    ),
  },
  {
    title: "Главное ограничение",
    desc: "Находим ключевую точку, которая тормозит рост: оффер, сайт, аналитика, реклама, отдел продаж.",
    result: "Вы понимаете, что исправлять надо «не все сразу», а только то, что реально влияет на результат.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/>
        <path d="M16 16L32 32M32 16L16 32" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="24" cy="24" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeDasharray="4 3"/>
      </svg>
    ),
  },
  {
    title: "План роста",
    desc: "Выбираем 1–2 приоритетных канала и конкретные шаги по сайту и рекламе.",
    result: "Вы понимаете, сколько клиентов и при каких бюджетах можно получать.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/>
        <rect x="14" y="30" width="4" height="6" rx="1" fill="hsl(28,100%,50%)" opacity="0.4"/>
        <rect x="21" y="24" width="4" height="12" rx="1" fill="hsl(28,100%,50%)" opacity="0.6"/>
        <rect x="28" y="16" width="4" height="20" rx="1" fill="hsl(28,100%,50%)" opacity="0.8"/>
        <path d="M32 14L36 12" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: "Внедрение и контроль",
    desc: "Настраиваем, измеряем и масштабируем то, что реально приносит прибыль.",
    result: "Вы получаете управляемый маркетинг вместо хаотичных запусков.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/>
        <path d="M24 12V24L32 28" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="24" cy="24" r="14" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/>
        <circle cx="24" cy="24" r="2" fill="hsl(28,100%,50%)"/>
      </svg>
    ),
  },
];

const afterResults = [
  { text: "Карту текущей ситуации", icon: <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.3"/><path d="M8 12L11 15L16 9" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg> },
  { text: "Расчёт точки окупаемости", icon: <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.3"/><path d="M8 12L11 15L16 9" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg> },
  { text: "Понимание главного ограничения роста", icon: <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.3"/><path d="M8 12L11 15L16 9" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg> },
  { text: "Предварительный сценарий роста и масштабирования", icon: <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.3"/><path d="M8 12L11 15L16 9" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg> },
];

function ScrollDrawnLine() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={containerRef} className="roadmap-scroll-line-container">
      <svg
        className="roadmap-scroll-svg"
        preserveAspectRatio="none"
        viewBox="0 0 4 100"
        fill="none"
      >
        {/* Background track */}
        <line x1="2" y1="0" x2="2" y2="100" stroke="hsl(28,100%,50%)" strokeWidth="0.5" opacity="0.15" />
        {/* Animated drawn line */}
        <motion.line
          x1="2" y1="0" x2="2" y2="100"
          stroke="hsl(28,100%,50%)"
          strokeWidth="1.5"
          style={{ pathLength }}
          strokeLinecap="round"
        />
      </svg>
      {/* Glow dot at the drawing tip */}
      <motion.div
        className="roadmap-scroll-dot"
        style={{ top: useTransform(scrollYProgress, [0, 1], ["0%", "100%"]) }}
      />
    </div>
  );
}

function RoadmapStep({ step, index, total }: { step: typeof steps[0]; index: number; total: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div ref={ref} initial={{ opacity: 0, x: -30 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: index * 0.12 }} className="roadmap-step">
      <div className="roadmap-rail">
        <motion.div className="roadmap-circle" initial={{ scale: 0 }} animate={isInView ? { scale: 1 } : {}} transition={{ duration: 0.4, delay: index * 0.12 + 0.1, type: "spring" }}>
          <div className="roadmap-step-icon">{step.icon}</div>
        </motion.div>
      </div>
      <div className="roadmap-content">
        <div className="glass-card card-padding">
          <div className="roadmap-step-number">0{index + 1}</div>
          <h3 className="roadmap-card-title">{step.title}</h3>
          <p className="roadmap-card-desc">{step.desc}</p>
          <p className="roadmap-card-result">↳ {step.result}</p>
        </div>
      </div>
    </motion.div>
  );
}

const HowItWorksSection = () => (
  <section id="approach" className="section-padding section-relative">
    <GlowOrb color="28 100% 50%" size={600} position="center-right" />
    <div className="section-inner">
      <AnimatedSection>
        <div className="section-label">
          <div className="section-label-line" />
          <span className="section-label-text">Наш подход</span>
        </div>
      </AnimatedSection>
      <AnimatedSection>
        <h2 className="heading-lg">Мы не «делаем сайт и запускаем рекламу». <span className="gradient-text">Мы выстраиваем управляемый маркетинг.</span></h2>
      </AnimatedSection>
      <div className="roadmap-wrapper" style={{ marginTop: "2.5rem" }}>
        <ScrollDrawnLine />
        <div className="roadmap-steps-list">
          {steps.map((step, i) => (
            <RoadmapStep key={i} step={step} index={i} total={steps.length} />
          ))}
        </div>
      </div>
      <AnimatedSection delay={0.3}>
        <div className="glass-card card-padding after-results-card">
          <h3 className="after-results-title">После первого разбора вы получите:</h3>
          <ul className="checklist">
            {afterResults.map((item, i) => (
              <li key={i} className="checklist-item">
                <span className="checklist-icon-svg">{item.icon}</span>
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </AnimatedSection>
    </div>
  </section>
);

export default HowItWorksSection;
