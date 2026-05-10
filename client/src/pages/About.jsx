import TeamCard from '../components/TeamCard';
import '../css/about.css';

function About() {
  const teamMembers = [
    {
      name: 'Sarah Wilson',
      role: 'Project Manager',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=500&q=80'
    },
    {
      name: 'Michael Reed',
      role: 'Frontend Developer',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80'
    },
    {
      name: 'Emily Johnson',
      role: 'UI Designer',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=500&q=80'
    }
  ];

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <h1>About Us</h1>
          <p>Learn more about SW Technologies and the people behind our work.</p>
        </div>
      </section>

      <section className="about-intro section-padding">
        <div className="container about-grid">
          <div>
            <span className="section-tag">Who we are</span>
            <h2>Helping businesses build a stronger online presence</h2>
            <p>
              SW Technologies is a fictional web design and development company
              focused on creating clean, responsive and affordable websites for
              small businesses.
            </p>
            <p>
              We keep our process simple: understand the business, plan the
              website, design a clear interface and build it with modern frontend
              tools.
            </p>
          </div>
          <div className="about-image-wrap">
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80"
              alt="Team meeting in office"
            />
            <div className="about-float-card">
              <strong>30+</strong>
              <span>happy business clients</span>
            </div>
          </div>
        </div>
      </section>

      <section className="mission-section section-padding">
        <div className="container mission-grid">
          <div className="info-card">
            <span>01</span>
            <h2>Our Mission</h2>
            <p>
              Our mission is to make professional websites accessible for small
              companies by using simple planning, clean design and reliable code.
            </p>
          </div>
          <div className="info-card">
            <span>02</span>
            <h2>Our Vision</h2>
            <p>
              Our vision is to become a trusted web partner for businesses that
              want to grow online without complicated technical processes.
            </p>
          </div>
        </div>
      </section>

      <section className="team-section section-padding">
        <div className="container">
          <div className="section-title">
            <span className="section-tag">Our team</span>
            <h2>Meet our team</h2>
          </div>
          <div className="team-grid">
            {teamMembers.map((member) => (
              <TeamCard
                key={member.name}
                image={member.image}
                name={member.name}
                role={member.role}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="stats-section section-padding">
        <div className="container stats-grid">
          <div>
            <h3>50+</h3>
            <p>Projects</p>
          </div>
          <div>
            <h3>30+</h3>
            <p>Clients</p>
          </div>
          <div>
            <h3>3+</h3>
            <p>Years Experience</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
