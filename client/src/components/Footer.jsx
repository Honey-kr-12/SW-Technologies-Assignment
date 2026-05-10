import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaArrowRight,
} from 'react-icons/fa';
import { apiRequest } from '../utils/api';
import '../css/footer.css';

function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (event) => {
    event.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      const data = await apiRequest('/newsletter/subscribe', {
        method: 'POST',
        body: JSON.stringify({ email })
      });
      setStatus({ type: 'success', message: data.message });
      setEmail('');
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="footer">
      {/* CTA SECTION */}
      {/* <div className="footer-cta-wrapper">
        <div className="container">
          <div className="footer-cta">
            <div className="footer-cta-text">
              <span>Let's Build Something Great</span>
              <h2>
                Ready to grow your business with a modern website?
              </h2>
              <p>
                We create clean, scalable and premium digital experiences for
                startups and businesses.
              </p>
            </div>

            <Link to="/contact" className="footer-cta-btn">
              Get Started
              <FaArrowRight />
            </Link>
          </div>
        </div>
      </div> */}

      {/* MAIN FOOTER */}
      <div className=" footer-content">
        {/* BRAND */}
        <div className="footer-box footer-brand">
          <Link to="/" className="footer-logo">
            <div className="footer-logo-icon">SW</div>
            <div>
              <h3>SW Technologies</h3>
              <span>Creative Digital Agency</span>
            </div>
          </Link>

          <p>
            We build premium websites and digital products that help businesses
            grow faster and stand out online.
          </p>

          <div className="footer-socials">
            <a href="https://facebook.com">
              <FaFacebookF />
            </a>

            <a href="https://instagram.com">
              <FaInstagram />
            </a>

            <a href="https://linkedin.com">
              <FaLinkedinIn />
            </a>

            <a href="https://twitter.com">
              <FaTwitter />
            </a>
          </div>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-box">
          <h4>Quick Links</h4>

          <div className="footer-links">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/services">Services</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>

        {/* SERVICES */}
        <div className="footer-box">
          <h4>Services</h4>

          <div className="footer-links">
            <Link to="/services">Website Design</Link>
            <Link to="/services">Web Development</Link>
            <Link to="/services">E-Commerce</Link>
            <Link to="/services">SEO Marketing</Link>
          </div>
        </div>

        {/* CONTACT */}
        <div className="footer-box">
          <h4>Contact</h4>

          <div className="footer-contact">
            <p>22 Business Street, New York, USA</p>
            <p>+1 234 567 8901</p>
            <p>info@swtechnologies.com</p>
            <p>Mon - Sat / 9AM - 6PM</p>
          </div>
        </div>

        <div className="footer-box newsletter-box">
          <h4>Newsletter</h4>
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Email address"
              aria-label="Email address"
            />
            <button type="submit" aria-label="Subscribe to newsletter" disabled={loading}>
              <FaArrowRight />
            </button>
          </form>
          {status.message && <p className={`newsletter-status ${status.type}`}>{status.message}</p>}
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="footer-bottom">
        <div className="container footer-bottom-content">
          <p>© 2026 SW Technologies. All rights reserved.</p>

          <div className="footer-bottom-links">
            <a href="/">Privacy Policy</a>
            <a href="/">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
