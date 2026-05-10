import { FaCode, FaLaptopCode, FaShoppingCart, FaBullhorn } from 'react-icons/fa';
import ServiceCard from '../components/ServiceCard';
import '../css/services.css';

function Services() {
  const services = [
    {
      icon: <FaLaptopCode />,
      title: 'Website Design',
      description:
        'We design clean and modern website layouts that match your brand and make information easy to find.'
    },
    {
      icon: <FaCode />,
      title: 'Website Development',
      description:
        'We build fast, responsive and user-friendly websites using React and modern frontend tools.'
    },
    {
      icon: <FaShoppingCart />,
      title: 'E-Commerce Development',
      description:
        'We create simple online store interfaces with product pages, carts and smooth shopping layouts.'
    },
    {
      icon: <FaBullhorn />,
      title: 'SEO & Digital Marketing',
      description:
        'We help improve your website structure, content basics and visibility for search engines.'
    }
  ];

  const processSteps = [
    {
      number: '01',
      title: 'Discover',
      text: 'We understand your goals, audience and the pages your website needs.'
    },
    {
      number: '02',
      title: 'Design',
      text: 'We create a clean layout direction with strong visual hierarchy.'
    },
    {
      number: '03',
      title: 'Build',
      text: 'We develop a responsive frontend and polish the details before launch.'
    }
  ];

  return (
    <>
      <section className="page-banner services-banner">
        <div className="container">
          <h1>Our Services</h1>
          <p>Practical website services for small and growing businesses.</p>
        </div>
      </section>

      <section className="services-page section-padding">
        <div className="container">
          <div className="services-intro">
            <div>
              <span className="section-tag">Built for conversion</span>
              <h2>Every service is shaped around clarity, speed and trust.</h2>
            </div>
            <p>
              We keep the process lean, but the final experience sharp enough to help
              your brand stand out from template-heavy competitors.
            </p>
          </div>
          <div className="service-detail-grid">
            {services.map((service) => (
              <ServiceCard
                key={service.title}
                icon={service.icon}
                title={service.title}
                description={service.description}
                buttonText="Learn More"
              />
            ))}
          </div>

          <div className="process-section">
            <div className="process-heading">
              <span className="section-tag">How we work</span>
              <h2>A simple process with polished execution</h2>
            </div>
            <div className="process-grid">
              {processSteps.map((step) => (
                <div className="process-card" key={step.number}>
                  <span>{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Services;
