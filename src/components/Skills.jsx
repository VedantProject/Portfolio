function SkillBadge({ skill }) {
  return <span className="skill-badge">{skill}</span>;
}

function Skills({ groups, title, subtitle }) {
  return (
    <section className="skills">
      <div className="container">
        <h2 className="section-title">{title}</h2>
        <p className="section-subtitle">{subtitle}</p>

        <div className="skills-grid">
          {groups.map((group) => (
            <div key={group.title} className="skill-category">
              <div className="skill-category-title">{group.title}</div>
              <div className="skill-badges">
                {group.items.map((skill) => (
                  <SkillBadge key={skill} skill={skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
