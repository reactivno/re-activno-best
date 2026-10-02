import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { GlowOrb, FloatingParticles } from "../LightEffects";
import BitrixForm from '../BitrixForm';

const CheckSvg = () => (
  <svg viewBox="0 0 24 24" fill="none" className="cta-check-svg">
    <circle cx="12" cy="12" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.3"/>
    <path d="M8 12L11 15L16 9" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CtaSection = ({ removeDots = false }: { removeDots?: boolean }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", contact: "", niche: "", requestType: "" });

  useEffect(() => {
    const handler = (e: Event) => {
      const type = (e as CustomEvent).detail as string;
      setFormData(prev => ({ ...prev, requestType: type }));
    };
    window.addEventListener("cta-request-type", handler);
    return () => window.removeEventListener("cta-request-type", handler);
  }, []);

  return (
    <section ref={ref} id="cta" className="section-padding section-divider section-relative">
      <div className="cta-3d-bg" />
      <GlowOrb color="28 100% 50%" size={700} position="center" />
      <FloatingParticles count={15} color="230 80% 60%" />
      <div className="cta-inner">
        <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ duration: 0.6 }} className="cta-label-center">
          <div className="section-label-line" />
          <span className="section-label-text">Следующий шаг</span>
          <div className="section-label-line" />
        </motion.div>
        <motion.h2 initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }} className="heading-lg cta-heading">
          Получите предложение на <span className="gradient-text">рост и масштабирование</span>
        </motion.h2>
        <motion.p initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ duration: 0.6, delay: 0.4 }} className="cta-subtitle">
          {removeDots ? "Покажем, где теряются деньги и что реально окупится в вашем случае" : "Покажем, где теряются деньги и что реально окупится в вашем случае."}
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.5 }} className="cta-checklist">
          {["Найдём главное ограничение роста", "Оценим канал по экономике", "Предложим сценарий масштабирования"].map((item, i) => (
            <div key={i} className="cta-check-item">
              <CheckSvg />
              <span className="cta-check-text">{item}</span>
            </div>
          ))}
        </motion.div>
        
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.6, delay: 0.6 }} className="glass-card card-padding">
          <BitrixForm src="https://cdn-ru.bitrix24.ru/b2952919/crm/form/loader_150.js" data="inline/150/phobwd"/>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.8 }} className="cta-contacts">
          <a href="tel:+78412461415" className="cta-contact-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            <span>+7 (841) 246-14-15</span>
          </a>
          <a href="mailto:info@re-activno.ru" className="cta-contact-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
            <span>info@re-activno.ru</span>
          </a>
          <div className="cta-contact-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
            <span>г. Пенза, ул. Красная, 9</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CtaSection;
