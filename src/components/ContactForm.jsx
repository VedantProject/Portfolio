import { useState } from 'react';

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: value
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Name is required';
    if (!formData.email.trim()) nextErrors.email = 'Email is required';
    if (!formData.message.trim()) nextErrors.message = 'Message is required';

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setSent(true);
      setFormData({ name: '', email: '', message: '' });
    }
  }

  return (
    <div className="contact-form-wrap">
      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <h3 className="contact-form-title">Send a Message</h3>

        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" type="text" value={formData.name} onChange={handleChange} placeholder="Your name" />
          {errors.name ? <p className="form-error">{errors.name}</p> : null}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="your.email@example.com" />
          {errors.email ? <p className="form-error">{errors.email}</p> : null}
        </div>

        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" value={formData.message} onChange={handleChange} placeholder="Write your message here" />
          {errors.message ? <p className="form-error">{errors.message}</p> : null}
        </div>

        <button type="submit" className="btn btn-primary contact-form-btn">
          Send Message
        </button>
      </form>

      {sent ? <p className="form-success-inline">Thanks, your message is ready to be sent.</p> : null}
    </div>
  );
}

export default ContactForm;
