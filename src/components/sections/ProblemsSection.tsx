import { AnimatedSection, StaggerChildren, StaggerItem } from "../AnimatedSection";
import { GlowOrb } from "../LightEffects";

const ProblemIcon = ({ variant }: { variant: number }) => {
  const icons = [
    // Declining graph
    <svg key="0" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="24" r="22" stroke="hsl(28, 100%, 50%)" strokeWidth="1.5" opacity="0.2"/>
      <path d="M12 16L20 22L28 18L36 32" stroke="hsl(28, 100%, 50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="36" cy="32" r="2.5" fill="hsl(28, 100%, 50%)"/>
      <path d="M32 30L36 32L34 36" stroke="hsl(28, 100%, 50%)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>,
    // Leaking funnel
    <svg key="1" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="24" r="22" stroke="hsl(28, 100%, 50%)" strokeWidth="1.5" opacity="0.2"/>
      <path d="M14 14H34L28 24V34L20 34V24L14 14Z" stroke="hsl(28, 100%, 50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="30" cy="30" r="1.5" fill="hsl(28, 100%, 50%)" opacity="0.6"/>
      <circle cx="33" cy="34" r="1" fill="hsl(28, 100%, 50%)" opacity="0.4"/>
    </svg>,
    // Locked orbit — ceiling
    <svg key="2" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="24" r="22" stroke="hsl(28, 100%, 50%)" strokeWidth="1.5" opacity="0.2"/>
      <circle cx="24" cy="24" r="10" stroke="hsl(28, 100%, 50%)" strokeWidth="2" strokeDasharray="4 3"/>
      <line x1="18" y1="18" x2="30" y2="30" stroke="hsl(28, 100%, 50%)" strokeWidth="2" strokeLinecap="round"/>
      <line x1="30" y1="18" x2="18" y2="30" stroke="hsl(28, 100%, 50%)" strokeWidth="2" strokeLinecap="round"/>
    </svg>,
    // Compass — no direction
    <svg key="3" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="24" r="22" stroke="hsl(28, 100%, 50%)" strokeWidth="1.5" opacity="0.2"/>
      <circle cx="24" cy="24" r="12" stroke="hsl(28, 100%, 50%)" strokeWidth="1.5"/>
      <circle cx="24" cy="24" r="2" fill="hsl(28, 100%, 50%)"/>
      <line x1="24" y1="12" x2="24" y2="16" stroke="hsl(28, 100%, 50%)" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="24" y1="32" x2="24" y2="36" stroke="hsl(28, 100%, 50%)" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="12" y1="24" x2="16" y2="24" stroke="hsl(28, 100%, 50%)" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="32" y1="24" x2="36" y2="24" stroke="hsl(28, 100%, 50%)" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>,
    // Disconnected nodes
    <svg key="4" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="24" r="22" stroke="hsl(28, 100%, 50%)" strokeWidth="1.5" opacity="0.2"/>
      <circle cx="24" cy="20" r="4" stroke="hsl(28, 100%, 50%)" strokeWidth="2"/>
      <circle cx="15" cy="34" r="3" stroke="hsl(28, 100%, 50%)" strokeWidth="1.5" opacity="0.3"/>
      <circle cx="33" cy="34" r="3" stroke="hsl(28, 100%, 50%)" strokeWidth="1.5" opacity="0.3"/>
      <line x1="21" y1="23" x2="17" y2="31" stroke="hsl(28, 100%, 50%)" strokeWidth="1" strokeDasharray="3 3" opacity="0.3"/>
      <line x1="27" y1="23" x2="31" y2="31" stroke="hsl(28, 100%, 50%)" strokeWidth="1" strokeDasharray="3 3" opacity="0.3"/>
    </svg>,
    // Rising bars — competitors
    <svg key="5" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="24" r="22" stroke="hsl(28, 100%, 50%)" strokeWidth="1.5" opacity="0.2"/>
      <rect x="13" y="28" width="4" height="8" rx="1" fill="hsl(28, 100%, 50%)" opacity="0.3"/>
      <rect x="20" y="22" width="4" height="14" rx="1" fill="hsl(28, 100%, 50%)" opacity="0.5"/>
      <rect x="27" y="16" width="4" height="20" rx="1" fill="hsl(28, 100%, 50%)" opacity="0.7"/>
      <path d="M34 12L36 14L34 16" stroke="hsl(28, 100%, 50%)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <line x1="28" y1="14" x2="36" y2="14" stroke="hsl(28, 100%, 50%)" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>,
  ];
  return <div className="problem-icon-svg">{icons[variant]}</div>;
};

const problems = [
  { text: "Лиды есть, но их объёма недостаточно — компания не может расти" },
  { text: "Лиды есть, но их стоимость выше допустимой — канал не приносит прибыль" },
  { text: "Один канал работает, но рост упёрся — второго стабильного источника нет" },
  { text: "Подрядчик выполняет задачи, но не предлагает стратегию развития" },
  { text: "Раньше хватало 1 канала (Авито, холодные продажи и т.д.), но сейчас этого недостаточно" },
  { text: "Конкуренты усиливают онлайн-каналы, а вы не понимаете, как масштабироваться" },
];

const ProblemsSection = () => (
  <section id="problems" className="section-padding section-alt-bg section-relative">
    <GlowOrb color="28 100% 50%" size={600} position="top-right" />
    <div className="section-inner">
      <AnimatedSection>
        <div className="section-label">
          <div className="section-label-line" />
          <span className="section-label-text">Узнаёте себя?</span>
        </div>
      </AnimatedSection>
      <AnimatedSection>
        <h2 className="heading-lg">Если у вас так — <span className="gradient-text">рост упирается не в рекламу, а в модель</span></h2>
      </AnimatedSection>
      <StaggerChildren className="grid-2col">
        {problems.map((problem, i) => (
          <StaggerItem key={i}>
            <div className="icon-card">
              <ProblemIcon variant={i} />
              <p className="icon-card-desc" style={{ fontSize: '1rem' }}>{problem.text}</p>
            </div>
          </StaggerItem>
        ))}
      </StaggerChildren>
      <AnimatedSection delay={0.3}>
        <p className="problems-footer">В такой ситуации проблема чаще всего не в «плохой рекламе».</p>
      </AnimatedSection>
    </div>
  </section>
);

export default ProblemsSection;
