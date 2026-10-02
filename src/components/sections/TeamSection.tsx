import { AnimatedSection, StaggerChildren, StaggerItem } from "../AnimatedSection";

type TeamMember = { name: string; role: string; desc: string; photo: string };

const departments: { title: string; members: TeamMember[] }[] = [
  {
    title: "Поисковая оптимизация (SEO)",
    members: [
      { name: "Анастасия", role: "Руководитель SEO-отдела", desc: "Выстраивает стратегию поискового продвижения так, чтобы SEO приносило прибыль, а не просто трафик.", photo: "/images/team/anastasiya.webp" },
      { name: "Антон", role: "Тим лид SEO", desc: "Работает с техническим и коммерческим SEO, выстраивает семантику и управляет ростом позиций.", photo: "/images/team/anton.jpg" },
    ],
  },
  {
    title: "Разработка",
    members: [
      { name: "Елена-Лилиана", role: "Менеджер проектов", desc: "Координирует команду и следит за тем, чтобы проект двигался по плану и по срокам.", photo: "/images/team/elena-liliana-new.png" },
      { name: "Алексей", role: "Дизайнер / Tap-Top разработчик", desc: "Проектирует интерфейсы, которые повышают конверсию и не мешают пользователю принимать решение.", photo: "/images/team/aleksej.webp" },
      { name: "Ярослав", role: "Lead Веб-разработчик", desc: "Обеспечивает скорость, безопасность, техническую устойчивость и готовность сайта к масштабированию.", photo: "/images/team/yaroslav.webp" },
      { name: "Никита", role: "Middle Веб-разработчик", desc: "Реализует техническую часть проектов: вёрстка, интеграции, доработки по SEO-требованиям.", photo: "/images/team/nikita.webp" },
    ],
  },
  {
    title: "Реклама",
    members: [
      { name: "Юлия", role: "Руководитель контекстной рекламы", desc: "Строит стратегию рекламных кампаний так, чтобы каналы окупались и масштабировались по экономике.", photo: "/images/team/yuliya.webp" },
      { name: "Владислав", role: "Контекстолог-стратег", desc: "Настраивает и оптимизирует рекламные кампании для максимальной отдачи от бюджета.", photo: "/images/team/vladislav.jpg" },
    ],
  },
  {
    title: "Поддержка",
    members: [
      { name: "Елена", role: "Руководитель отдела поддержки", desc: "Организует техническую и клиентскую поддержку, решает вопросы оперативно.", photo: "/images/team/elena.webp" },
      { name: "Евгения", role: "Контент-менеджер", desc: "Управляет контентом на сайтах клиентов: публикации, обновления, оформление страниц.", photo: "/images/team/evgeniya.webp" },
    ],
  },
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
                <img src="/images/team/darya.jpg" alt="Дарья Дяпина" loading="lazy" />
              </div>
            </div>
            <div className="team-lead-info">
              <h3 className="team-lead-name">Дарья Дяпина</h3>
              <p className="team-lead-role">{text("Руководитель · Стратегия и performance-подход")}</p>
              <p className="team-lead-desc">{text("12 лет в digital, фокус на окупаемости и росте. Лично руководит стратегией каждого проекта.")}</p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Departments */}
      <div className="team-depts">
      {departments.map((dept, di) => (
        <div key={di} className="team-dept" style={{ marginTop: "2.5rem" }}>
          <AnimatedSection delay={0.05 * di}>
            <h3 className="team-dept-title">{dept.title}</h3>
          </AnimatedSection>
          <StaggerChildren className="grid-4col">
            {dept.members.map((member, i) => (
              <StaggerItem key={i}>
                <div className="glass-card team-member-card">
                  <div className="team-member-photo">
                    <img src={member.photo} alt={member.name} loading="lazy" />
                  </div>
                  <div className="team-member-info">
                    <h3 className="team-member-name">{member.name}</h3>
                    <p className="team-member-role">{member.role}</p>
                    <p className="team-member-desc">{text(member.desc)}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      ))}
      </div>
    </div>
  </section>
  );
};

export default TeamSection;
