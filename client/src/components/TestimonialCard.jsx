import { FaQuoteLeft, FaStar } from 'react-icons/fa';

function TestimonialCard({ text, name, role, image }) {
  return (
    <div className="testimonial-card">
      <div className="quote-icon">
        <FaQuoteLeft />
      </div>
      <div className="stars">
        {[1, 2, 3, 4, 5].map((star) => (
          <FaStar key={star} />
        ))}
      </div>
      <p>{text}</p>
      <div className="testimonial-user">
        <img src={image} alt={name} />
        <div>
          <h4>{name}</h4>
          <span>{role}</span>
        </div>
      </div>
    </div>
  );
}

export default TestimonialCard;
