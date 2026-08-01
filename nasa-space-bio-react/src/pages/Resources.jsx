import Header from '../components/layouts/Header';
import Footer from '../components/layouts/Footer';
import SpaceBackground from '../components/layouts/SpaceBackground';

const Resources = () => {
  return (
    <div className="resources-page min-h-screen text-light pt-20">
      <SpaceBackground />
      <Header />

      <main className="resources-container max-w-7xl mx-auto px-8 py-8">
        <section className="resources-section">
          <h1 className="section-title text-center text-secondary text-5xl mb-10 relative pb-4 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-24 after:h-1 after:bg-gradient-primary after:rounded">
            Research Resources
          </h1>

          <div className="resources-intro text-center max-w-[800px] mx-auto mb-12 text-lg leading-[1.7] text-white/80">
            <p>Access a curated collection of space biology research materials, datasets, and scientific publications from leading organizations.</p>
          </div>

          <div className="resources-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {/* NASA Data Repositories */}
            <div className="resource-category bg-dark/70 rounded-xl p-6 border border-primary/20 backdrop-blur-md">
              <h2 className="text-primary mt-0 mb-6 text-2xl flex items-center gap-2">
                <i className="fas fa-database"></i>
                NASA Data Repositories
              </h2>
              <ul className="resource-list list-none p-0 m-0">
                <li className="mb-4">
                  <a
                    href="https://www.nasa.gov/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block py-4 px-4 bg-[#11192880] rounded-lg text-white no-underline transition-all duration-300 border border-transparent hover:bg-primary/15 hover:border-primary/30 hover:translate-x-1"
                  >
                    <i className="fas fa-external-link-alt mr-2 text-primary"></i>
                    NASA Space Biology Program
                    <span className="block text-sm text-white/70 mt-1 ml-6">
                      Official NASA portal for space biology research
                    </span>
                  </a>
                </li>
                <li className="mb-4">
                  <a
                    href="https://www.nasa.gov/open/data.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block py-4 px-4 bg-[#11192880] rounded-lg text-white no-underline transition-all duration-300 border border-transparent hover:bg-primary/15 hover:border-primary/30 hover:translate-x-1"
                  >
                    <i className="fas fa-external-link-alt mr-2 text-primary"></i>
                    NASA Open Data Portal
                    <span className="block text-sm text-white/70 mt-1 ml-6">
                      Access to NASA's open datasets and APIs
                    </span>
                  </a>
                </li>
                <li className="mb-4">
                  <a
                    href="https://lsda.jsc.nasa.gov/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block py-4 px-4 bg-[#11192880] rounded-lg text-white no-underline transition-all duration-300 border border-transparent hover:bg-primary/15 hover:border-primary/30 hover:translate-x-1"
                  >
                    <i className="fas fa-external-link-alt mr-2 text-primary"></i>
                    Life Sciences Data Archive
                    <span className="block text-sm text-white/70 mt-1 ml-6">
                      NASA's repository of life sciences research data
                    </span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Research Publications */}
            <div className="resource-category bg-dark/70 rounded-xl p-6 border border-primary/20 backdrop-blur-md">
              <h2 className="text-primary mt-0 mb-6 text-2xl flex items-center gap-2">
                <i className="fas fa-book"></i>
                Research Publications
              </h2>
              <ul className="resource-list list-none p-0 m-0">
                <li className="mb-4">
                  <a
                    href="https://pubmed.ncbi.nlm.nih.gov/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block py-4 px-4 bg-[#11192880] rounded-lg text-white no-underline transition-all duration-300 border border-transparent hover:bg-primary/15 hover:border-primary/30 hover:translate-x-1"
                  >
                    <i className="fas fa-external-link-alt mr-2 text-primary"></i>
                    PubMed
                    <span className="block text-sm text-white/70 mt-1 ml-6">
                      Biomedical literature from MEDLINE and other sources
                    </span>
                  </a>
                </li>
                <li className="mb-4">
                  <a
                    href="https://ui.adsabs.harvard.edu/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block py-4 px-4 bg-[#11192880] rounded-lg text-white no-underline transition-all duration-300 border border-transparent hover:bg-primary/15 hover:border-primary/30 hover:translate-x-1"
                  >
                    <i className="fas fa-external-link-alt mr-2 text-primary"></i>
                    NASA/ADS
                    <span className="block text-sm text-white/70 mt-1 ml-6">
                      Astrophysics Data System for scientific literature
                    </span>
                  </a>
                </li>
                <li className="mb-4">
                  <a
                    href="https://www.ncbi.nlm.nih.gov/pmc/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block py-4 px-4 bg-[#11192880] rounded-lg text-white no-underline transition-all duration-300 border border-transparent hover:bg-primary/15 hover:border-primary/30 hover:translate-x-1"
                  >
                    <i className="fas fa-external-link-alt mr-2 text-primary"></i>
                    PubMed Central
                    <span className="block text-sm text-white/70 mt-1 ml-6">
                      Free full-text archive of biomedical literature
                    </span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Research Tools */}
            <div className="resource-category bg-dark/70 rounded-xl p-6 border border-primary/20 backdrop-blur-md">
              <h2 className="text-primary mt-0 mb-6 text-2xl flex items-center gap-2">
                <i className="fas fa-microscope"></i>
                Research Tools
              </h2>
              <ul className="resource-list list-none p-0 m-0">
                <li className="mb-4">
                  <a
                    href="https://huggingface.co/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block py-4 px-4 bg-[#11192880] rounded-lg text-white no-underline transition-all duration-300 border border-transparent hover:bg-primary/15 hover:border-primary/30 hover:translate-x-1"
                  >
                    <i className="fas fa-external-link-alt mr-2 text-primary"></i>
                    Hugging Face
                    <span className="block text-sm text-white/70 mt-1 ml-6">
                      State-of-the-art NLP models and datasets
                    </span>
                  </a>
                </li>
                <li className="mb-4">
                  <a
                    href="https://www.ncbi.nlm.nih.gov/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block py-4 px-4 bg-[#11192880] rounded-lg text-white no-underline transition-all duration-300 border border-transparent hover:bg-primary/15 hover:border-primary/30 hover:translate-x-1"
                  >
                    <i className="fas fa-external-link-alt mr-2 text-primary"></i>
                    NCBI Resources
                    <span className="block text-sm text-white/70 mt-1 ml-6">
                      National Center for Biotechnology Information
                    </span>
                  </a>
                </li>
                <li className="mb-4">
                  <a
                    href="https://www.spaceappschallenge.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block py-4 px-4 bg-[#11192880] rounded-lg text-white no-underline transition-all duration-300 border border-transparent hover:bg-primary/15 hover:border-primary/30 hover:translate-x-1"
                  >
                    <i className="fas fa-external-link-alt mr-2 text-primary"></i>
                    NASA Space Apps Challenge
                    <span className="block text-sm text-white/70 mt-1 ml-6">
                      Open data challenges and resources
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="additional-resources mt-16">
            <h2 className="text-4xl text-white text-center mb-8 flex items-center justify-center gap-3">
              <i className="fas fa-link"></i>
              Additional Resources
            </h2>
            <div className="resource-tags flex flex-wrap gap-4 mt-6 justify-center">
              <a href="https://www.nasa.gov/centers/ames/spacebiosciences" className="resource-tag inline-block py-2 px-5 bg-primary/10 text-white rounded-[20px] no-underline text-sm transition-all duration-300 border border-primary/30 hover:bg-primary/20 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(108,99,255,0.1)]" target="_blank" rel="noopener noreferrer">
                NASA Ames Space Biosciences
              </a>
              <a href="https://www.nasa.gov/centers/johnson/" className="resource-tag inline-block py-2 px-5 bg-primary/10 text-white rounded-[20px] no-underline text-sm transition-all duration-300 border border-primary/30 hover:bg-primary/20 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(108,99,255,0.1)]" target="_blank" rel="noopener noreferrer">
                NASA Johnson Space Center
              </a>
              <a href="https://www.nasa.gov/mission_pages/station/research/experiments/explorer/" className="resource-tag inline-block py-2 px-5 bg-primary/10 text-white rounded-[20px] no-underline text-sm transition-all duration-300 border border-primary/30 hover:bg-primary/20 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(108,99,255,0.1)]" target="_blank" rel="noopener noreferrer">
                ISS Research Experiments
              </a>
              <a href="https://www.nasa.gov/centers/ames/research/space-biosciences/" className="resource-tag inline-block py-2 px-5 bg-primary/10 text-white rounded-[20px] no-underline text-sm transition-all duration-300 border border-primary/30 hover:bg-primary/20 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(108,99,255,0.1)]" target="_blank" rel="noopener noreferrer">
                Space Biosciences Research
              </a>
              <a href="https://www.nasa.gov/centers/ames/earthscience" className="resource-tag inline-block py-2 px-5 bg-primary/10 text-white rounded-[20px] no-underline text-sm transition-all duration-300 border border-primary/30 hover:bg-primary/20 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(108,99,255,0.1)]" target="_blank" rel="noopener noreferrer">
                Earth Science at NASA
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Resources;
