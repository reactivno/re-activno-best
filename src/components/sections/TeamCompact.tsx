type TeamCompactMember = { name: string; role: string; photo: string };

/**
 * Компактный блок команды для внутренних страниц — в одном ряду,
 * как на главной: небольшое фото, под ним имя и роль.
 */
const TeamCompact = ({ members }: { members: TeamCompactMember[] }) => (
  <div className="team-compact-grid">
    {members.map((m) => (
      <div key={m.name} className="team-compact-item">
        <div className="team-compact-photo">
          <img src={m.photo} alt={m.name} loading="lazy" decoding="async" />
        </div>
        <div className="team-compact-info">
          <h3 className="team-compact-name">{m.name}</h3>
          <p className="team-compact-role">{m.role}</p>
        </div>
      </div>
    ))}
  </div>
);

export default TeamCompact;
