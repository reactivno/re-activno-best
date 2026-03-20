import { motion } from "framer-motion";
import { lazy, Suspense, useState, useEffect } from "react";
import { GlowOrb } from "../LightEffects";
import { openBitrix24Form } from "@/lib/bitrix24";

const HeroScene = lazy(() => import("../HeroScene"));

const lineReveal = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.8, delay: 0.3 + i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
  }),
};

const BulletIcon = ({ variant }: { variant: number }) => {
  const icons = [
    <svg key="0" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.3"/><path d="M8 16L12 8L16 16" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><line x1="9.5" y1="13" x2="14.5" y2="13" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round"/></svg>,
    <svg key="1" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.3"/><path d="M7 17L10 10L14 14L17 7" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><circle cx="17" cy="7" r="1.5" fill="hsl(28,100%,50%)"/></svg>,
    <svg key="2" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.3"/><rect x="8" y="8" width="8" height="8" rx="2" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/><circle cx="12" cy="12" r="2" fill="hsl(28,100%,50%)"/></svg>,
  ];
  return <span className="hero-feature-icon-svg">{icons[variant]}</span>;
};

const bullets = [
  "Считаем, какой канал окупится ещё до запуска",
  "Снижаем стоимость и увеличиваем количество лидов без хаоса",
  "Делаем сайт под трафик — увеличиваем конверсию и убираем потери",
];

const altCtas = [
  { label: "Посчитать окупаемость канала", requestType: "окупаемость канала", event: "click_economy_cta" },
  { label: "Найти точку ограничения роста", requestType: "ограничение роста", event: "click_growth_cta" },
  { label: "Спланировать запуск второго канала", requestType: "запуск второго канала", event: "click_second_channel_cta" },
];

const handleCtaClick = (requestType: string, eventName: string, buttonLabel: string) => {
  window.dispatchEvent(new CustomEvent("open-modal-form", { detail: { requestType, buttonLabel } }));
  const w = window as Window & { gtag?: (...args: unknown[]) => void };
  if (typeof w.gtag === "function") {
    w.gtag("event", eventName);
  }
};

const HeroSection = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [phase, setPhase] = useState<"sphere" | "content">("sphere");

  useEffect(() => {
    const onScroll = () => setScrollProgress(Math.min(window.scrollY / window.innerHeight, 1));
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Sphere shows first, then after 1.2s transition to content
  useEffect(() => {
    const timer = setTimeout(() => setPhase("content"), 1200);
    return () => clearTimeout(timer);
  }, []);

  const sphereReady = phase === "content";

  return (
    <section id="hero" className="hero section-relative">
      {/* 3D sphere — starts centered & large, then shrinks to background */}
      <motion.div
        className="hero-3d-bg"
        initial={{ opacity: 0, scale: 1.3 }}
        animate={
          sphereReady
            ? { opacity: 0.6, scale: 1, transition: { duration: 1, ease: "easeInOut" } }
            : { opacity: 1, scale: 1.3, transition: { duration: 0.8, ease: "easeOut" } }
        }
      >
        <Suspense fallback={null}>
          <HeroScene mouse={{ x: 0, y: 0 }} scrollProgress={scrollProgress} />
        </Suspense>
      </motion.div>

      <GlowOrb color="28 100% 50%" size={800} position="center-right" />

      {/* Content appears after sphere moves to background */}
      <motion.div
        className="hero-content"
        initial={{ opacity: 0 }}
        animate={sphereReady ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={sphereReady ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="hero-tag"
        >
          <motion.div
            className="hero-tag-line"
            initial={{ scaleX: 0 }}
            animate={sphereReady ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.25 }}
            style={{ transformOrigin: "left" }}
          />
          <span className="hero-tag-text">Контекст · SEO · Сайты</span>
        </motion.div>

        <h1 className="hero-title">
          <motion.span
            style={{ display: "block" }}
            custom={0}
            initial="hidden"
            animate={sphereReady ? "visible" : "hidden"}
            variants={lineReveal}
          >
            Онлайн-привлечение клиентов,
          </motion.span>
          <motion.span
            style={{ display: "block" }}
            custom={1}
            initial="hidden"
            animate={sphereReady ? "visible" : "hidden"}
            variants={lineReveal}
          >
            которое приносит <span className="hero-shimmer">прибыль</span>
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={sphereReady ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="hero-subtitle"
        >
          Выстраиваем управляемый маркетинг для производства, ecom и сфера услуг: считаем экономику, выбираем рабочие каналы и строим систему роста.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={sphereReady ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="hero-features-grid"
          style={{ marginBottom: "1.5rem" }}
        >
          {bullets.map((b, i) => (
            <motion.div
              key={i}
              className="hero-feature-card"
              initial={{ opacity: 0, y: 20 }}
              animate={sphereReady ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.9 + i * 0.1 }}
              whileHover={{ y: -4, borderColor: "hsl(28, 100%, 50%)" }}
            >
              <BulletIcon variant={i} />
              <p className="hero-feature-text">{b}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={sphereReady ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="hero-cta-group"
        >
          <motion.button
            className="btn-primary"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleCtaClick("модель привлечения", "click_main_cta", "Обсудить модель привлечения")}
          >
            Обсудить модель привлечения <span className="animate-bounce-arrow">→</span>
          </motion.button>

          <div className="hero-alt-ctas">
            {altCtas.map((cta, i) => (
              <motion.button
                key={i}
                className="hero-alt-cta-link"
                onClick={() => handleCtaClick(cta.requestType, cta.event, cta.label)}
                initial={{ opacity: 0 }}
                animate={sphereReady ? { opacity: 1 } : {}}
                transition={{ delay: 1.15 + i * 0.08 }}
                whileHover={{ x: 4 }}
              >
                <span className="hero-alt-cta-dash">—</span> {cta.label}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={sphereReady ? { opacity: 1 } : {}}
        transition={{ delay: 1.5 }}
        className="scroll-indicator"
      >
        <span className="scroll-indicator-text">scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="scroll-indicator-line" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
