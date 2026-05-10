import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaCode,
  FaLaptopCode,
  FaShoppingCart,
  FaSearch,
  FaUsers,
  FaMobileAlt,
  FaRocket,
  FaChartLine,
  FaCheckCircle,
  FaArrowRight
} from 'react-icons/fa';
import ServiceCard from '../components/ServiceCard';
import TestimonialCard from '../components/TestimonialCard';
import QuoteModal from '../components/QuoteModal';
import '../css/home.css';

function Home() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const services = [
    {
      icon: <FaLaptopCode />,
      title: 'Web Design',
      description: 'Modern website designs that look professional and are easy to use.'
    },
    {
      icon: <FaCode />,
      title: 'Web Development',
      description: 'Responsive and reliable websites built with clean frontend code.'
    },
    {
      icon: <FaShoppingCart />,
      title: 'E-Commerce',
      description: 'Simple online stores that help small businesses sell products online.'
    },
    {
      icon: <FaSearch />,
      title: 'SEO',
      description: 'Basic SEO setup to help your website reach more customers.'
    }
  ];

  const features = [
    { icon: <FaUsers />, title: 'Experienced Team' },
    { icon: <FaMobileAlt />, title: 'Responsive Design' },
    { icon: <FaRocket />, title: 'Fast Performance' },
    { icon: <FaChartLine />, title: 'SEO Friendly' }
  ];

  return (
    <>
      <section className="hero-section">
        <div className="container hero-content">
          <div className="hero-text">
            <span className="hero-badge">
              <FaCheckCircle />
              Trusted web partner for growing brands
            </span>
            <h1>Digital experiences that make small brands look premium</h1>
            <p>
              SW Technologies designs polished websites, conversion-focused interfaces
              and smooth frontend experiences for ambitious service businesses.
            </p>
            <div className="hero-buttons">
              <button type="button" className="primary-btn" onClick={() => setQuoteOpen(true)}>
                Get a Free Quote
                <FaArrowRight />
              </button>
              <Link to="/services" className="secondary-btn">
                View Our Services
              </Link>
            </div>
            <div className="hero-trust">
              <div>
                <strong>50+</strong>
                <span>Projects launched</span>
              </div>
              <div>
                <strong>98%</strong>
                <span>Client satisfaction</span>
              </div>
              <div>
                <strong>3+</strong>
                <span>Years building</span>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-image">
              <img
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=900&q=80"
                alt="Team working on a website project"
              />
            </div>
            <div className="floating-card project-card">
              <span>Live project</span>
              <strong>Website redesign</strong>
              <div className="progress-line">
                <span></span>
              </div>
            </div>
            <div className="floating-card score-card">
              <strong>94</strong>
              <span>Performance score</span>
            </div>
          </div>
        </div>
      </section>
      <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />

      <section className="section-padding">
        <div className="container">
          <div className="section-title split-title">
            <div>
            <span className="section-tag">What we do</span>
              <h2>Launch-ready services with a premium finish</h2>
            </div>
            <p>Focused design and frontend work that helps small teams show up like established brands.</p>
          </div>
          <div className="services-grid">
            {services.map((service) => (
              <ServiceCard
                key={service.title}
                icon={service.icon}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* <section className="why-section section-padding">
        <div className="container">
          <div className="section-title">
            <span className="section-tag">Why choose us</span>
            <h2>Simple, reliable and business focused</h2>
          </div>
          <div className="why-grid">
            {features.map((feature) => (
              <div className="why-card" key={feature.title}>
                <div className="why-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding testimonials-section">
        <div className="container">
          <div className="section-title">
            <span className="section-tag">Testimonials</span>
            <h2>What clients say</h2>
          </div>
          <div className="testimonial-grid">
            <TestimonialCard
              text="SW Technologies delivered a clean website for our company and made the whole process easy."
              name="Olivia Carter"
              role="Owner, Carter Studio"
              image="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80"
            />
            <TestimonialCard
              text="The team understood our requirements and created a responsive website that works great on mobile."
              name="Daniel Brooks"
              role="Manager, FreshMart"
              image="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80"
            />
          </div>
        </div>
      </section> */}
    </>
  );
}

export default Home;
