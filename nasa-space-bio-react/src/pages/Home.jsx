import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/layouts/Header';
import Footer from '../components/layouts/Footer';
import SpaceBackground from '../components/layouts/SpaceBackground';
import ScrollToTop from '../components/layouts/ScrollToTop';
import Earth3D from '../components/Earth3D';

const Home = () => {
  const navigate = useNavigate();
  const [questionInput, setQuestionInput] = useState('');

  const handleQuestionSubmit = (e) => {
    e.preventDefault();
    if (questionInput.trim()) {
      sessionStorage.setItem('pendingQuestion', questionInput);
      navigate('/chat');
    }
  };

  const handleSuggestionClick = (question) => {
    setQuestionInput(question);
    sessionStorage.setItem('pendingQuestion', question);
    navigate('/chat');
  };

  return (
    <div className="min-h-screen">
      <SpaceBackground />
      <Header />

      <main>
        {/* Hero Section */}
        <section className="hero min-h-screen flex flex-col lg:flex-row justify-between items-center py-32 px-[5%] pt-[8rem] pb-20 relative overflow-hidden" id="start">
          <div className="hero-content flex-1 max-w-[700px] relative z-10">
            <h1 className="title text-[3.5rem] mb-6 bg-gradient-to-r from-white to-[#b3b3ff] bg-clip-text text-transparent leading-tight max-lg:text-5xl max-md:text-4xl max-sm:text-3xl">
              Explore NASA's Space Biology Research
            </h1>
            <p className="subtitle text-xl text-white/80 mb-10 max-w-[600px] max-md:text-lg">
              Ask any question about biology in space and get clear, concise answers powered by NASA's research data.
            </p>

            <div className="search-container bg-white/5 backdrop-blur-md rounded-custom p-8 border border-white/10 shadow-custom mb-8">
              <form onSubmit={handleQuestionSubmit} className="search-box flex relative max-w-[700px] mx-auto my-8 bg-white/5 rounded-full border border-white/10 overflow-hidden transition-all duration-300 focus-within:shadow-[0_0_0_2px_rgba(108,99,255,0.3)] focus-within:border-primary">
                <input
                  type="text"
                  value={questionInput}
                  onChange={(e) => setQuestionInput(e.target.value)}
                  placeholder="Ask me about space biology..."
                  required
                  className="flex-1 py-4 px-6 border-none bg-transparent text-white text-base outline-none placeholder:text-white/50"
                />
                <button
                  type="submit"
                  className="btn-send w-10 h-10 rounded-full bg-primary text-white border-none cursor-pointer flex items-center justify-center transition-all duration-300 m-0 flex-shrink-0 hover:bg-primary-dark"
                >
                  <i className="fas fa-paper-plane text-base"></i>
                </button>
              </form>
              
              <div className="suggestions flex flex-wrap items-center gap-2 text-sm text-white/60">
                <span>Try asking:</span>
                <button
                  type="button"
                  className="suggestion-btn"
                  onClick={() => handleSuggestionClick("How does microgravity affect human bones?")}
                >
                  How does microgravity affect human bones?
                </button>
                <button
                  type="button"
                  className="suggestion-btn"
                  onClick={() => handleSuggestionClick("What crops can grow on the ISS?")}
                >
                  What crops can grow on the ISS?
                </button>
                <button
                  type="button"
                  className="suggestion-btn"
                  onClick={() => handleSuggestionClick("How does space radiation affect DNA?")}
                >
                  How does space radiation affect DNA?
                </button>
              </div>
            </div>
          </div>

          <div className="hero-image flex-1 flex justify-center items-center relative z-10 max-lg:flex-[0_0_auto] max-lg:w-full max-lg:mt-8 max-md:mt-6">
            <div className="max-lg:scale-75 max-md:scale-60 max-sm:scale-50">
              <Earth3D />
            </div>
          </div>
        </section>

        {/* NASA Biology Research Section */}
        <section className="nasa-research py-20 bg-gradient-to-br from-[#0c142b] to-[#0a1122] relative overflow-hidden before:content-[''] before:absolute before:top-0 before:left-0 before:w-full before:h-full before:bg-[radial-gradient(circle_at_20%_30%,rgba(108,99,255,0.1)_0%,transparent_25%),radial-gradient(circle_at_80%_70%,rgba(0,180,216,0.1)_0%,transparent_25%)] before:z-0">
          <div className="research-container max-w-7xl mx-auto px-8 relative z-10">
            <div className="section-header text-center mb-16">
              <h2 className="text-5xl text-white mb-4 font-bold relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-1/2 after:-translate-x-1/2 after:w-20 after:h-1 after:bg-gradient-to-r after:from-primary after:to-secondary after:rounded-sm max-md:text-4xl">
                NASA Biology Research
              </h2>
              <p className="text-white/80 text-lg max-w-[700px] mx-auto leading-relaxed">
                Exploring the effects of space on biological systems and developing technologies for human space exploration.
              </p>
            </div>

            <div className="research-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Research Card 1 */}
              <div className="research-card bg-white/[0.03] border border-white/5 rounded-xl overflow-hidden transition-all duration-300 relative backdrop-blur-md hover:-translate-y-1 hover:shadow-[0_15px_30px_rgba(0,0,0,0.3)] hover:border-primary/20 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                <div className="card-image h-[200px] overflow-hidden relative">
                  <img
                    src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
                    alt="Space Biology Research"
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="card-content p-7">
                  <h3 className="text-white text-2xl mb-4 font-semibold">Microgravity Effects</h3>
                  <p className="text-white/70 text-[0.95rem] leading-relaxed mb-6">
                    Studying how microgravity affects biological systems and developing countermeasures for long-duration space missions.
                  </p>
                  <div className="card-meta flex items-center justify-between mt-6 pt-5 border-t border-white/5">
                    <div className="meta-item flex items-center text-white/60 text-sm">
                      <i className="fas fa-flask mr-2 text-primary"></i>
                      <span>Biology</span>
                    </div>
                    <a href="#" className="read-more inline-flex items-center text-primary font-medium no-underline transition-all duration-300 hover:text-secondary">
                      Read More
                      <i className="fas fa-arrow-right ml-2 transition-transform duration-300"></i>
                    </a>
                  </div>
                </div>
              </div>

              {/* Research Card 2 */}
              <div className="research-card bg-white/[0.03] border border-white/5 rounded-xl overflow-hidden transition-all duration-300 relative backdrop-blur-md hover:-translate-y-1 hover:shadow-[0_15px_30px_rgba(0,0,0,0.3)] hover:border-primary/20 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <div className="card-image h-[200px] overflow-hidden relative">
                  <img
                    src="https://images.unsplash.com/photo-1501862700950-18382cd41497?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
                    alt="Plant Growth in Space"
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="card-content p-7">
                  <h3 className="text-white text-2xl mb-4 font-semibold">Plant Growth</h3>
                  <p className="text-white/70 text-[0.95rem] leading-relaxed mb-6">
                    Investigating plant growth and development in microgravity to support future deep space exploration missions.
                  </p>
                  <div className="card-meta flex items-center justify-between mt-6 pt-5 border-t border-white/5">
                    <div className="meta-item flex items-center text-white/60 text-sm">
                      <i className="fas fa-seedling mr-2 text-primary"></i>
                      <span>Botany</span>
                    </div>
                    <a href="#" className="read-more inline-flex items-center text-primary font-medium no-underline transition-all duration-300 hover:text-secondary">
                      Read More
                      <i className="fas fa-arrow-right ml-2 transition-transform duration-300"></i>
                    </a>
                  </div>
                </div>
              </div>

              {/* Research Card 3 */}
              <div className="research-card bg-white/[0.03] border border-white/5 rounded-xl overflow-hidden transition-all duration-300 relative backdrop-blur-md hover:-translate-y-1 hover:shadow-[0_15px_30px_rgba(0,0,0,0.3)] hover:border-primary/20 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                <div className="card-image h-[200px] overflow-hidden relative">
                  <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRU6LJfdQbmDHTO6VHbhDrQaxUeSzj4R0s6xQ&s"
                    alt="Human Health in Space"
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="card-content p-7">
                  <h3 className="text-white text-2xl mb-4 font-semibold">Human Health</h3>
                  <p className="text-white/70 text-[0.95rem] leading-relaxed mb-6">
                    Understanding how space affects human physiology and psychology to keep astronauts healthy during long missions.
                  </p>
                  <div className="card-meta flex items-center justify-between mt-6 pt-5 border-t border-white/5">
                    <div className="meta-item flex items-center text-white/60 text-sm">
                      <i className="fas fa-user-astronaut mr-2 text-primary"></i>
                      <span>Health</span>
                    </div>
                    <a href="#" className="read-more inline-flex items-center text-primary font-medium no-underline transition-all duration-300 hover:text-secondary">
                      Read More
                      <i className="fas fa-arrow-right ml-2 transition-transform duration-300"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="research-cta text-center mt-12 py-8">
              <a
                href="/chat"
                className="btn-primary inline-flex items-center gap-2 py-3 px-8 text-lg rounded-full bg-gradient-primary text-white no-underline transition-all duration-300 shadow-[0_4px_15px_rgba(108,99,255,0.3)] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(108,99,255,0.4)]"
              >
                Ask a Question
                <i className="fas fa-arrow-right text-base"></i>
              </a>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="features py-24 px-[5%] text-center bg-dark/60 relative" id="research">
          <h2 className="section-title">Research Areas</h2>
          
          <div className="feature-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-dna"></i>
              </div>
              <h3 className="text-2xl mb-4 text-white">Microgravity Effects</h3>
              <p className="text-white/70 text-base">
                Explore how microgravity impacts biological systems and human physiology.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-leaf"></i>
              </div>
              <h3 className="text-2xl mb-4 text-white">Space Agriculture</h3>
              <p className="text-white/70 text-base">
                Discover research on growing plants in space for food and life support.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-viruses"></i>
              </div>
              <h3 className="text-2xl mb-4 text-white">Microbes in Space</h3>
              <p className="text-white/70 text-base">
                Learn about microbial behavior in space environments.
              </p>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="about py-24 px-[5%] text-center relative" id="about">
          <div className="about-content max-w-[800px] mx-auto text-center">
            <h2 className="section-title">About SpaceBio Explorer</h2>
            <p className="text-white/80 text-lg leading-[1.8] mb-8">
              SpaceBio Explorer is an AI-powered chatbot that makes NASA's space biology research accessible to everyone. Our mission is to bridge the gap between complex scientific research and curious minds by providing clear, accurate, and engaging answers about biology in space.
            </p>
            <p className="text-white/80 text-lg leading-[1.8] mb-8">
              Powered by NASA's open data and advanced natural language processing, we help students, educators, and space enthusiasts explore the fascinating world of space biology.
            </p>
          </div>
        </section>

        {/* Team Section */}
        <section className="team-section py-24 px-[5%]">
          <h2 className="section-title">Our Team</h2>
          
          <div className="team-container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 max-w-7xl mx-auto">
            <div className="team-member text-center">
              <div className="member-avatar w-24 h-24 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center text-4xl text-primary border-2 border-primary overflow-hidden">
                <img src="/img/mohammed_mostafa.jpg" alt="Mohamed Moustafa" className="team-photo" />
              </div>
              <h3 className="text-white my-2 text-lg">Mohamed Moustafa</h3>
              <p className="text-white/60 text-sm">AI Developer</p>
            </div>

            <div className="team-member text-center">
              <div className="member-avatar w-24 h-24 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center text-4xl text-primary border-2 border-primary overflow-hidden">
                <img src="/img/ahmed_atef.jpg" alt="Ahmed Atef" className="team-photo" />
              </div>
              <h3 className="text-white my-2 text-lg">Ahmed Atef</h3>
              <p className="text-white/60 text-sm">Mern Stack Developer</p>
            </div>

            <div className="team-member text-center">
              <div className="member-avatar w-24 h-24 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center text-4xl text-primary border-2 border-primary overflow-hidden">
                <img src="/img/ahmed_zedan.jpg" alt="Ahmed Zedan" className="team-photo" />
              </div>
              <h3 className="text-white my-2 text-lg">Ahmed Zedan</h3>
              <p className="text-white/60 text-sm">Team Leader</p>
            </div>

            <div className="team-member text-center">
              <div className="member-avatar w-24 h-24 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center text-4xl text-primary border-2 border-primary overflow-hidden">
                <img src="/img/mai.jpg" alt="Mai Mohamed" className="team-photo" />
              </div>
              <h3 className="text-white my-2 text-lg">Mai Mohamed</h3>
              <p className="text-white/60 text-sm">Researcher & Designer</p>
            </div>

            <div className="team-member text-center">
              <div className="member-avatar w-24 h-24 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center text-4xl text-primary border-2 border-primary overflow-hidden">
                <img src="/img/beshoy.jpg" alt="Beshoy George" className="team-photo" />
              </div>
              <h3 className="text-white my-2 text-lg">Beshoy George</h3>
              <p className="text-white/60 text-sm">Full Stack Developer</p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Home;
