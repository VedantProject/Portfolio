import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <p>Vedant Kasat</p>
          <p>Computer Science Student | Full Stack Developer</p>
        </div>

        <div className="footer-links">
          <Link className="footer-link" to="/projects" aria-label="Projects page">
            P
          </Link>
          <Link className="footer-link" to="/contact" aria-label="Contact page">
            C
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
