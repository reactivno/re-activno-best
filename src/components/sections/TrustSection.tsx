import { AnimatedSection, StaggerChildren, StaggerItem } from "../AnimatedSection";
import { GlowOrb } from "../LightEffects";

const trustPoints = [
  {
    title: "Сначала считаем — потом запускаем",
    desc: "Работаем с цифрами, а не с гипотезами «на глаз».",
    icon: (
      <svg viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/>
        <path d="M14 34L20 26L26 30L34 16" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="34" cy="16" r="2.5" fill="hsl(28,100%,50%)"/>
        <line x1="14" y1="14" x2="14" y2="36" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="14" y1="36" x2="36" y2="36" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: "Сайт под трафик, а не «для красоты»",
    desc: "Каждая страница решает конкретную задачу конверсии.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/>
        <rect x="14" y="14" width="20" height="20" rx="3" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/>
        <line x1="14" y1="20" x2="34" y2="20" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/>
        <circle cx="24" cy="28" r="4" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/>
        <circle cx="24" cy="28" r="1.5" fill="hsl(28,100%,50%)"/>
      </svg>
    ),
  },
  {
    title: "Не ведём каналы в вакууме",
    desc: "Связываем рекламу, SEO, сайт и аналитику в единую систему.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/>
        <circle cx="18" cy="18" r="4" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/>
        <circle cx="30" cy="18" r="4" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/>
        <circle cx="24" cy="32" r="4" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/>
        <line x1="21" y1="20" x2="27" y2="20" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/>
        <line x1="20" y1="21" x2="22" y2="29" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/>
        <line x1="28" y1="21" x2="26" y2="29" stroke="hsl(28,100%,50%)" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    title: "Говорим честно",
    desc: "Если канал не окупится — скажем прямо.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="22" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.2"/>
        <path d="M16 28C16 28 20 34 24 34C28 34 32 28 32 28" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M24 14V24" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="24" cy="20" r="6" stroke="hsl(28,100%,50%)" strokeWidth="1.5" strokeDasharray="3 3"/>
      </svg>
    ),
  },
];

const TrustSection = () => (
  <section id="trust" className="section-padding section-relative">
    <GlowOrb color="230 70% 50%" size={500} position="center-right" />
    <div className="section-inner">
      <AnimatedSection>
        <div className="section-label">
          <div className="section-label-line" />
          <span className="section-label-text">Почему мы</span>
        </div>
      </AnimatedSection>
      <AnimatedSection>
        <h2 className="heading-lg">Почему нам <span className="gradient-text">доверяют</span></h2>
      </AnimatedSection>
      <StaggerChildren className="grid-2col">
        {trustPoints.map((point, i) => (
          <StaggerItem key={i}>
            <div className="icon-card">
              <div className="problem-icon-svg">{point.icon}</div>
              <h3 className="icon-card-title">{point.title}</h3>
              <p className="icon-card-desc">{point.desc}</p>
            </div>
          </StaggerItem>
        ))}
      </StaggerChildren>
    </div>
  </section>
);

export default TrustSection;
