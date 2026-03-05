import { AnimatedSection, StaggerChildren, StaggerItem } from "../AnimatedSection";
import { GlowOrb } from "../LightEffects";

const causes = [
  { title: "Нет расчёта экономики", desc: "Каналы запускаются без понимания допустимой цены клиента. Продвижение может давать лиды, но не прибыль." },
  { title: "Сайт не готов под трафик", desc: "Страницы не заточены под конкретный канал. Посетители заходят, а заявки теряются." },
  { title: "Нет нормальной аналитики", desc: "Непонятно, какой канал реально приносит прибыль, а какой — просто тратит бюджет." },
  { title: "Каналы работают разрозненно", desc: "Контекст, SEO, сайт и продажи существуют отдельно. Нет единой стратегии." },
  { title: "Нет плана масштабирования", desc: "Есть желание расти, но нет понимания — что делать первым, что вторым и при каких цифрах это сходится." },
];

const WhyNotGrowingSection = () => (
  <section id="why" className="section-padding section-alt-bg section-relative">
    <GlowOrb color="230 70% 50%" size={500} position="center-left" />
    <div className="section-inner">
      <AnimatedSection>
        <div className="section-label">
          <div className="section-label-line" />
          <span className="section-label-text">Почему не работает</span>
        </div>
      </AnimatedSection>
      <AnimatedSection>
        <h2 className="heading-lg">Обычно дело не в канале — <span className="gradient-text">а в отсутствии системы</span></h2>
      </AnimatedSection>
      <StaggerChildren className="stack stack-6">
        {causes.map((cause, i) => (
          <StaggerItem key={i}>
            <div className="glass-card card-padding">
              <div className="card-row">
                <span className="cause-number">0{i + 1}</span>
                <div>
                  <h3 className="cause-title">{cause.title}</h3>
                  <p className="cause-desc">{cause.desc}</p>
                </div>
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerChildren>
    </div>
  </section>
);

export default WhyNotGrowingSection;
