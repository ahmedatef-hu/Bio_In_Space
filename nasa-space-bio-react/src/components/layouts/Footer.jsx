import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-darker/90 py-16 px-[5%] border-t border-white/5">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
        {/* Section 1 */}
        <div className="footer-section">
          <h4 className="text-white text-xl mb-6 relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-0.5 after:bg-gradient-to-r after:from-primary after:to-secondary">
            SpaceBio Explorer
          </h4>
          <p className="text-white/60 mb-6">
            Making space biology research accessible to everyone.
          </p>
        </div>

        {/* Section 2 */}
        <div className="footer-section">
          <h4 className="text-white text-xl mb-6 relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-0.5 after:bg-gradient-to-r after:from-primary after:to-secondary">
            Quick Links
          </h4>
          <Link
            to="/"
            className="block text-white/60 mb-3 transition-all duration-300 hover:text-primary hover:pl-1"
          >
            Ask a Question
          </Link>
          <a
            href="/#research"
            className="block text-white/60 mb-3 transition-all duration-300 hover:text-primary hover:pl-1"
          >
            Research Areas
          </a>
          <a
            href="/#about"
            className="block text-white/60 mb-3 transition-all duration-300 hover:text-primary hover:pl-1"
          >
            About
          </a>
        </div>

        {/* Section 3 */}
        <div className="footer-section">
          <h4 className="text-white text-xl mb-6 relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-0.5 after:bg-gradient-to-r after:from-primary after:to-secondary">
            Connect
          </h4>
          <div className="flex gap-4">
            <a
              href="#"
              aria-label="Twitter"
              className="flex items-center justify-center w-10 h-10 bg-white/5 rounded-full text-white/60 transition-all duration-300 hover:bg-gradient-to-r hover:from-primary hover:to-secondary hover:text-white hover:-translate-y-1"
            >
              <i className="fab fa-twitter"></i>
            </a>
            <a
              href="#"
              aria-label="GitHub"
              className="flex items-center justify-center w-10 h-10 bg-white/5 rounded-full text-white/60 transition-all duration-300 hover:bg-gradient-to-r hover:from-primary hover:to-secondary hover:text-white hover:-translate-y-1"
            >
              <i className="fab fa-github"></i>
            </a>
            <a
              href="#"
              aria-label="LinkedIn"
              className="flex items-center justify-center w-10 h-10 bg-white/5 rounded-full text-white/60 transition-all duration-300 hover:bg-gradient-to-r hover:from-primary hover:to-secondary hover:text-white hover:-translate-y-1"
            >
              <i className="fab fa-linkedin"></i>
            </a>
          </div>
        </div>
      </div>

      <div className="text-center pt-8 border-t border-white/5 text-white/40 text-sm">
        <p>&copy; 2023 SpaceBio Explorer. Not affiliated with NASA. Data sourced from NASA's open research repositories.</p>
      </div>
    </footer>
  );
};

export default Footer;
