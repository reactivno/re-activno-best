import { AnimatedSection, StaggerChildren, StaggerItem } from "../AnimatedSection";

type TeamMember = { name: string; role: string; desc: string; photo: string };

const departments: { title: string; members: TeamMember[] }[] = [
  {
    title: "SEO-продвижение",
    members: [
      { name: "Анастасия", role: "Руководитель SEO-отдела", desc: "Выстраивает стратегию поискового продвижения так, чтобы SEO приносило прибыль, а не просто трафик.", photo: "/images/team/anastasiya.webp" },
      { name: "Наталья", role: "Копирайтер", desc: "Создаёт тексты, которые работают на конверсию и отвечают требованиям поисковых систем.", photo: "/images/team/natalya.webp" },
      { name: "Антон", role: "SEO-специалист", desc: "Работает с техническим и коммерческим SEO, выстраивает семантику и управляет ростом позиций.", photo: "/images/team/anton.jpg" },
    ],
  },
  {
    title: "Разработка",
    members: [
      { name: "Елена-Лилиана", role: "Менеджер проектов", desc: "Координирует команду и следит за тем, чтобы проект двигался по плану и по срокам.", photo: "/__l5e/assets-v1/452a96ee-11a5-4f4f-aa9e-e96bbece3540/elena-liliana-new.png" },
      { name: "Алексей", role: "Дизайнер / Tap-Top разработчик", desc: "Проектирует интерфейсы, которые повышают конверсию и не мешают пользователю принимать решение.", photo: "/images/team/aleksej.webp" },
      { name: "Ярослав", role: "Lead Веб-разработчик", desc: "Обеспечивает скорость, безопасность, техническую устойчивость и готовность сайта к масштабированию.", photo: "/images/team/yaroslav.webp" },
      { name: "Никита", role: "Middle Веб-разработчик", desc: "Реализует техническую часть проектов: вёрстка, интеграции, доработки по SEO-требованиям.", photo: "/images/team/nikita.webp" },
    ],
  },
  {
    title: "Реклама",
    members: [
      { name: "Юлия", role: "Руководитель контекстной рекламы", desc: "Строит стратегию рекламных кампаний так, чтобы каналы окупались и масштабировались по экономике.", photo: "/images/team/yuliya.webp" },
      { name: "Владислав", role: "Специалист по настройке рекламы", desc: "Настраивает и оптимизирует рекламные кампании для максимальной отдачи от бюджета.", photo: "/images/team/vladislav.jpg" },
      { name: "Елена", role: "Аккаунт-менеджер по КР", desc: "Ведёт коммуникацию с клиентами, контролирует выполнение задач и отчётность по рекламе.", photo: "/images/team/elena.webp" },
    ],
  },
  {
    title: "Поддержка",
    members: [
      { name: "Мария", role: "Руководитель отдела поддержки", desc: "Организует техническую и клиентскую поддержку, решает вопросы оперативно.", photo: "/images/team/mariya.webp" },
      { name: "Евгения", role: "Контент-менеджер", desc: "Управляет контентом на сайтах клиентов: публикации, обновления, оформление страниц.", photo: "/images/team/evgeniya.webp" },
    ],
  },
];

const TeamSection = () => (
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
              <p className="team-lead-role">Руководитель · Стратегия и performance-подход</p>
              <p className="team-lead-desc">12 лет в digital, фокус на окупаемости и росте. Лично руководит стратегией каждого проекта.</p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Departments */}
      {departments.map((dept, di) => (
        <div key={di} style={{ marginTop: "2.5rem" }}>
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
                    <p className="team-member-desc">{member.desc}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      ))}
    </div>
  </section>
);

export default TeamSection;
