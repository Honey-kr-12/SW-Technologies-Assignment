import { FaArrowRight } from 'react-icons/fa';

function ServiceCard({ icon, title, description, buttonText }) {
  return (
    <div className="service-card">
      <div className="card-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      {buttonText && (
        <button className="small-btn">
          {buttonText}
          <FaArrowRight />
        </button>
      )}
    </div>
  );
}

export default ServiceCard;
