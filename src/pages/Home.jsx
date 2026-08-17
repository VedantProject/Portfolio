import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <main className="loading-screen">
        <div className="loading-card">
          <div className="loading-ring" />
          <p>Loading portfolio...</p>
        </div>
      </main>
    );
  }

  return (
    <main>
      <section className="hero">
        <div className="hero-container container">
          <div className="profile-image-placeholder">
            <img src="/Vedant24.jpg" alt="Profile photo of Vedant Kasat" className="profile-image" />
          </div>

          <h1 className="hero-title">Vedant Kasat</h1>
          <div className="hero-subtitle">Computer Science Student | Full Stack Developer | Competitive Programmer</div>
          <p className="hero-description">
            Third-year Computer Science student focused on backend systems and problem solving. Building scalable
            applications with the MERN stack and solving algorithmic challenges.
          </p>

          <div className="hero-buttons">
            <Link to="/projects" className="btn btn-primary">
              View Projects
            </Link>
            <Link to="/contact" className="btn btn-secondary">
              Contact Me
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
