import { AnimatedSection, StaggerChildren, StaggerItem } from "../AnimatedSection";
import { GlowOrb } from "../LightEffects";

const CheckSvg = () => (
  <svg viewBox="0 0 24 24" fill="none" className="branded-check-icon">
    <circle cx="12" cy="12" r="10" stroke="hsl(28,100%,50%)" strokeWidth="1.5" opacity="0.3"/>
    <path d="M8 12L11 15L16 9" stroke="hsl(28,100%,50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const industries = ["Производство", "E-com", "Сфера услуг"];

const fits = [
  "Есть цель расти и готовность принимать решения по цифрам",
  "Нужен окупаемый канал, а не «просто трафик»",
  "Планируете масштабирование: второй/третий канал, новые регионы",
  "Нужно привести в порядок сайт и аналитику",
];

const ForWhomSection = () => (
  <section id="for-whom" className="section-padding section-alt-bg section-relative">
    <GlowOrb color="230 70% 50%" size={400} position="bottom-right" delay={0.3} />
    <div className="section-inner">
      <AnimatedSection>
        <div className="section-label">
          <div className="section-label-line" />
          <span className="section-label-text">Для кого</span>
        </div>
      </AnimatedSection>
      <AnimatedSection>
        <h2 className="heading-lg">Кому мы <span className="gradient-text">сильнее всего подходим</span></h2>
        <p className="text-sub" style={{ marginBottom: "2rem" }}>Лучше всего работаем с компаниями, которым нужен рост в интернете и понятная экономика:</p>
      </AnimatedSection>
      <AnimatedSection delay={0.1}>
        <div className="industry-tags">
          {industries.map((ind, i) => (
            <span key={i} className="industry-tag">{ind}</span>
          ))}
        </div>
      </AnimatedSection>
      <AnimatedSection delay={0.15}>
        <h3 className="foundation-title">Подходим, если:</h3>
      </AnimatedSection>
      <StaggerChildren className="grid-2col">
        {fits.map((item, i) => (
          <StaggerItem key={i}>
            <div className="glass-card card-padding">
              <div className="card-row">
                <CheckSvg />
                <p className="text-body">{item}</p>
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerChildren>
      <AnimatedSection delay={0.3}>
        <div className="glass-card card-padding" style={{ marginTop: "2rem" }}>
          <h3 className="foundation-title">Если вы из другой сферы</h3>
          <p className="text-sub" style={{ marginBottom: "1rem" }}>Мы подойдём вам, если:</p>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {[
              "У вас есть повторяемая модель продаж или средний чек от 50 тыс руб.",
              "Важна окупаемость, а не просто трафик",
              "Есть цель масштабироваться через онлайн-каналы",
            ].map((item, i) => (
              <div key={i} className="card-row">
                <CheckSvg />
                <p className="text-body">{item}</p>
              </div>
            ))}
          </div>
          <p className="text-muted text-body" style={{ marginTop: "1rem" }}>Если это про вас — формат работы будет релевантен независимо от отрасли.</p>
        </div>
      </AnimatedSection>
      <AnimatedSection delay={0.4}>
        <div className="glass-card card-padding foundation-card" style={{ marginTop: "1.5rem" }}>
          <h3 className="foundation-title">Если фундамента нет</h3>
          <p className="text-muted text-body">Если CRM, аналитика или сайт не готовы — начнём с базового фундамента. Иначе рост будет неуправляемым.</p>
        </div>
        <p className="text-muted text-body">Если канал не окупится — <span className="text-primary-color" style={{ fontWeight: 600 }}>скажем прямо.</span></p>
      </AnimatedSection>
    </div>
  </section>
);

export default ForWhomSection;
