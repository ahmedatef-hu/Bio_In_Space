import Header from '../components/layouts/Header';
import Footer from '../components/layouts/Footer';
import SpaceBackground from '../components/layouts/SpaceBackground';

const About = () => {
  const teamMembers = [
    {
      name: "Mohamed Moustafa",
      role: "AI Developer",
      bio: "Specialized in machine learning and natural language processing. Developed the AI models that power our chatbot's understanding of space biology concepts.",
      image: "/img/mohammed_mostafa.jpg"
    },
    {
      name: "Ahmed Atef",
      role: "Mern Stack Developer",
      bio: "Expert in creating responsive and interactive user interfaces. Responsible for the website's design and user experience.",
      image: "/img/ahmed_atef.jpg"
    },
    {
      name: "Ahmed Zedan",
      role: "Team Leader",
      bio: "Leads the development team and ensures project milestones are met. Coordinates between different team members and stakeholders.",
      image: "/img/ahmed_zedan.jpg"
    },
    {
      name: "Mai Mohamed",
      role: "Researcher & Designer",
      bio: "Researches space biology topics and designs the visual elements of the platform. Ensures scientific accuracy in all content.",
      image: "/img/mai.jpg"
    },
    {
      name: "Beshoy George",
      role: "Full Stack Developer",
      bio: "Handles both front-end and back-end development. Ensures smooth integration between different components of the platform.",
      image: "/img/beshoy.jpg"
    }
  ];

  return (
    <div className="about-page">
      <SpaceBackground />
      <Header />

      <main className="about-container">
        <section className="about-section">
          <h1 className="section-title">About the Project</h1>

          <div className="about-card">
            <h2>Our Mission</h2>
            <p>
              Space Biology Explorer is an innovative platform designed to make NASA's space biology research accessible to everyone.
              Our goal is to bridge the gap between complex scientific research and curious minds by providing intuitive
              tools for exploring space biology data and publications.
            </p>
          </div>

          <div className="impact-section">
            <h2>Impact</h2>
            <div className="impact-grid">
              <div className="impact-card">
                <i className="fas fa-microscope"></i>
                <h3>For Researchers</h3>
                <p>
                  Access to comprehensive space biology research and data analysis tools to accelerate scientific discoveries.
                </p>
              </div>

              <div className="impact-card">
                <i className="fas fa-chart-line"></i>
                <h3>For Managers</h3>
                <p>
                  Data-driven insights and visualizations to support decision-making and research planning.
                </p>
              </div>

              <div className="impact-card">
                <i className="fas fa-graduation-cap"></i>
                <h3>For Students</h3>
                <p>
                  An educational resource to learn about space biology and explore real NASA research data.
                </p>
              </div>
            </div>
          </div>

          <div className="team-section">
            <h2 className="section-title">Our Team</h2>
            <p className="section-subtitle">Meet the talented individuals behind Space Biology Explorer</p>

            <div className="team-grid">
              {teamMembers.map((member, index) => (
                <div key={index} className="team-member">
                  <div className="member-avatar">
                    <img src={member.image} alt={member.name} className="team-photo" />
                    <div className="social-links">
                      <a href="#" className="social-link"><i className="fab fa-linkedin"></i></a>
                      <a href="#" className="social-link"><i className="fab fa-github"></i></a>
                    </div>
                  </div>
                  <div className="member-info">
                    <h3>{member.name}</h3>
                    <p className="role">{member.role}</p>
                    <p className="bio">{member.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="credits-section">
            <h2>Credits & Acknowledgments</h2>
            <ul className="credits-list">
              <li><i className="fas fa-space-shuttle"></i> NASA Open APIs and Research Data</li>
              <li><i className="fas fa-brain"></i> HuggingFace AI Models</li>
              <li><i className="fas fa-database"></i> NASA Space Biology Data Repository</li>
              <li><i className="fas fa-book"></i> PubMed Research Database</li>
              <li><i className="fas fa-star"></i> ADS (Astrophysics Data System)</li>
            </ul>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
