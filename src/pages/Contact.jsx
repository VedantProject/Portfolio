import ContactForm from '../components/ContactForm';

function Contact() {
  return (
    <main>
      <section className="contact">
        <div className="container">
          <h1 className="section-title">Contact</h1>
          <p className="section-subtitle">Get in touch — I'd love to hear from you</p>

          <div className="contact-content">
            <div className="contact-cards">
              <div className="contact-card">
                <div className="contact-icon" aria-hidden="true">
                  ✉️
                </div>
                <h3>Email</h3>
                <p>
                  <a href="mailto:kv24csb0a34@student.niw.ac.in">kv24csb0a34@student.niw.ac.in</a>
                </p>
              </div>

              <div className="contact-card">
                <div className="contact-icon">
                  <img src="/linkedin.png" alt="LinkedIn" />
                </div>
                <h3>LinkedIn</h3>
                <p>
                  <a href="https://www.linkedin.com/in/kasat-vedant/" target="_blank" rel="noreferrer">
                    Vedant Kasat
                  </a>
                </p>
              </div>

              <div className="contact-card">
                <div className="contact-icon">
                  <img src="/github.png" alt="GitHub" />
                </div>
                <h3>GitHub</h3>
                <p>
                  <a href="https://github.com/VedantProject" target="_blank" rel="noreferrer">
                    github.com/VedantProject
                  </a>
                </p>
              </div>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;
