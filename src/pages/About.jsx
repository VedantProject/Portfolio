import Skills from '../components/Skills';

function About() {
  const skillGroups = [
    {
      title: 'Languages',
      items: ['C++', 'JavaScript', 'HTML', 'CSS']
    },
    {
      title: 'Backend',
      items: ['Node.js', 'Express']
    },
    {
      title: 'Database & Tools',
      items: ['MongoDB', 'Git', 'GitHub', 'VS Code']
    }
  ];

  return (
    <main>
      <section className="about">
        <div className="container">
          <h1 className="section-title">About Me</h1>
          <p className="section-subtitle">Third Year CSE Student · MERN Stack Developer · Competitive Programmer</p>

          <div className="about-content">
            <article className="about-card">
              <h3>Hi, I'm Vedant Kasat</h3>
              <p>
                I am a Third Year Computer Science student with a passion for backend engineering and algorithmic
                problem solving. I build full-stack applications using the MERN stack and enjoy tackling complex
                system and performance challenges.
              </p>
              <p>Interests: Backend Systems and Problem Solving</p>
            </article>

            <div className="stats-grid">
              <div className="stat-card">
                <span className="stat-number">500+</span>
                <span className="stat-label">LeetCode Problems Solved</span>
              </div>

              <div className="stat-card">
                <span className="stat-number">1516</span>
                <span className="stat-label">Codeforces Rating</span>
              </div>

              <div className="stat-card">
                <span className="stat-number">1604</span>
                <span className="stat-label">CodeChef Rating</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Skills title="Skills" subtitle="Technologies and tools I use regularly" groups={skillGroups} />
    </main>
  );
}

export default About;
