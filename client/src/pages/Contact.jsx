import { useState } from 'react';
import { FaChevronDown, FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa';
import { apiRequest } from '../utils/api';
import '../css/contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const faqs = [
    {
      question: 'How long does a website project take?',
      answer: 'Most small business websites take around 2 to 4 weeks depending on the number of pages and content readiness.'
    },
    {
      question: 'Can you redesign an existing website?',
      answer: 'Yes. We can refresh the design, improve mobile layouts and make the website easier for visitors to use.'
    },
    {
      question: 'Do you help with website content?',
      answer: 'We can guide the page structure and suggest content improvements so the website feels clear and professional.'
    }
  ];

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Enter a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    return newErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSuccessMessage('');
      setServerError('');
      return;
    }

    setErrors({});
    setServerError('');
    setLoading(true);

    try {
      const data = await apiRequest('/contact', {
        method: 'POST',
        body: JSON.stringify(formData)
      });
      setSuccessMessage(data.message);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      setServerError(error.message);
      setSuccessMessage('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="page-banner contact-banner">
        <div className="container">
          <h1>Contact Us</h1>
          <p>Have a project in mind? Send us a message and we will get back to you.</p>
        </div>
      </section>

      <section className="contact-section section-padding">
        <div className="container contact-grid">
          <div className="contact-form-box">
            <span className="section-tag">Get in touch</span>
            <h2>Send us a message</h2>
            {successMessage && <p className="success-message">{successMessage}</p>}
            {serverError && <p className="error-message">{serverError}</p>}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder=" "
                  value={formData.name}
                  onChange={handleChange}
                />
                <label htmlFor="name">Name</label>
                {errors.name && <span>{errors.name}</span>}
              </div>

              <div className="form-group">
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder=" "
                  value={formData.email}
                  onChange={handleChange}
                />
                <label htmlFor="email">Email</label>
                {errors.email && <span>{errors.email}</span>}
              </div>

              <div className="form-group">
                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  placeholder=" "
                  value={formData.phone}
                  onChange={handleChange}
                />
                <label htmlFor="phone">Phone</label>
                {errors.phone && <span>{errors.phone}</span>}
              </div>

              <div className="form-group">
                <input
                  id="subject"
                  type="text"
                  name="subject"
                  placeholder=" "
                  value={formData.subject}
                  onChange={handleChange}
                />
                <label htmlFor="subject">Subject</label>
                {errors.subject && <span>{errors.subject}</span>}
              </div>

              <div className="form-group">
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder=" "
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
                <label htmlFor="message">Message</label>
                {errors.message && <span>{errors.message}</span>}
              </div>

              <button type="submit" className="primary-btn" disabled={loading}>
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>

          <div className="contact-info-box">
            <h2>Contact Details</h2>
            <div className="contact-item">
              <FaMapMarkerAlt />
              <div>
                <h4>Address</h4>
                <p>22 Business Street, New York, USA</p>
              </div>
            </div>
            <div className="contact-item">
              <FaPhoneAlt />
              <div>
                <h4>Phone</h4>
                <p>+1 234 567 8901</p>
              </div>
            </div>
            <div className="contact-item">
              <FaEnvelope />
              <div>
                <h4>Email</h4>
                <p>info@swtechnologies.com</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="map-section">
        <iframe
          title="SW Technologies location"
          src="https://www.google.com/maps?q=New%20York%20City&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>

      <section className="faq-section section-padding">
        <div className="container faq-container">
          <div className="section-title">
            <span className="section-tag">FAQ</span>
            <h2>Common questions</h2>
            <p>Quick answers before we start discussing your project.</p>
          </div>

          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div className={openFaq === index ? 'faq-item active' : 'faq-item'} key={faq.question}>
                <button type="button" onClick={() => setOpenFaq(openFaq === index ? null : index)}>
                  {faq.question}
                  <FaChevronDown />
                </button>
                <p>{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
