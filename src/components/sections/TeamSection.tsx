import { AnimatedSection } from "../AnimatedSection";

type TeamMember = { name: string; dept: string; photo: string };

const lead = {
  name: "Дарья Дяпина",
  role: "Руководитель · Стратегия и performance-подход",
  desc: "15 лет в диджитал, фокус на окупаемости и росте. Лично руководит стратегией каждого проекта.",
  photo: "/images/team/darya.jpg",
};

// Один смешанный порядок без разбивки по отделам.
const members: TeamMember[] = [
  { name: "Анастасия", dept: "Поисковая оптимизация (SEO)", photo: "/images/team/anastasiya.webp" },
  { name: "Ярослав", dept: "Разработка", photo: "/images/team/yaroslav.webp" },
  { name: "Юлия", dept: "Реклама", photo: "/images/team/yuliya.webp" },
  { name: "Елена-Лилиана", dept: "Разработка", photo: "/images/team/elena-liliana-new.png" },
  { name: "Владислав", dept: "Реклама", photo: "/images/team/vladislav.jpg" },
  { name: "Алексей", dept: "Разработка", photo: "/images/team/aleksej.webp" },
  { name: "Евгения", dept: "Поддержка", photo: "/images/team/evgeniya.webp" },
  { name: "Антон", dept: "Поисковая оптимизация (SEO)", photo: "/images/team/anton.jpg" },
  { name: "Елена", dept: "Поддержка", photo: "/images/team/elena.webp" },
  { name: "Никита", dept: "Разработка", photo: "/images/team/nikita.webp" },
];

const TeamSection = ({ removeDots = false }: { removeDots?: boolean }) => {
  const text = (value: string) => removeDots ? value.replace(/\s*·\s*/g, ", ").replace(/\.\s*/g, " ").trim() : value;

  return (
  <section id="team" className="section-padding section-divider section-relative">
    <div className="section-inner">
      <AnimatedSection>
        <div className="section-label">
          <div className="section-label-line" />
          <span className="section-label-text">Команда</span>
        </div>
      </AnimatedSection>

      <AnimatedSection>
        <h2 className="heading-lg">С вами работает <span className="gradient-text">команда, а не «один директолог»</span></h2>
      </AnimatedSection>

      {/* Lead */}
      <AnimatedSection delay={0.1}>
        <div className="glass-card team-lead">
          <div className="team-lead-inner">
            <div className="team-lead-photo">
              <div className="team-lead-photo-wrap">
                <img src={lead.photo} alt={lead.name} loading="lazy" />
              </div>
            </div>
            <div className="team-lead-info">
              <h3 className="team-lead-name">{lead.name}</h3>
              <p className="team-lead-role">{text(lead.role)}</p>
              <p className="team-lead-desc">{text(lead.desc)}</p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Смешанная сетка без отделов */}
      <div className="team-chaos-grid">
        {members.map((member, i) => (
          <div key={i} className="team-chaos-item">
            <div className="team-member-card">
              <div className="team-member-photo">
                <img src={member.photo} alt={member.name} loading="lazy" />
              </div>
              <div className="team-member-info">
                <h3 className="team-member-name">{member.name}</h3>
                <p className="team-member-dept">{member.dept}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
  );
};

export default TeamSection;
