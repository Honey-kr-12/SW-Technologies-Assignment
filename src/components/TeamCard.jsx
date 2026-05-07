import { FaDribbble, FaLinkedinIn, FaTwitter } from 'react-icons/fa';

function TeamCard({ image, name, role }) {
  return (
    <div className="team-card">
      <div className="team-image">
        <img src={image} alt={name} />
      </div>
      <div className="team-info">
        <h3>{name}</h3>
        <p>{role}</p>
        <div className="team-socials">
          <a href="https://linkedin.com" aria-label={`${name} LinkedIn`}>
            <FaLinkedinIn />
          </a>
          <a href="https://twitter.com" aria-label={`${name} Twitter`}>
            <FaTwitter />
          </a>
          <a href="https://dribbble.com" aria-label={`${name} Dribbble`}>
            <FaDribbble />
          </a>
        </div>
      </div>
    </div>
  );
}

export default TeamCard;
