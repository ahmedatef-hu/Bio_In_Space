import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    document.body.classList.toggle('nav-open');
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    document.body.classList.remove('nav-open');
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 992) {
        closeMenu();
      }
    };

    const handleClickOutside = (e) => {
      if (window.innerWidth <= 992 &&
          !e.target.closest('nav') &&
          !e.target.closest('.nav-toggle') &&
          isMenuOpen) {
        closeMenu();
      }
    };

    window.addEventListener('resize', handleResize);
    document.addEventListener('click', handleClickOutside);

    return () => {
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('click', handleClickOutside);
    };
  }, [isMenuOpen]);

  const isActive = (path) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 w-full py-6 px-[5%] flex justify-between items-center z-[1000] bg-dark/80 backdrop-blur-md border-b border-white/10">
      <Link to="/" className="logo z-[1001]">
        <i className="fas fa-rocket"></i>
        <span>SpaceBio</span>Explorer
      </Link>
      
      <button
        className="nav-toggle hidden lg:hidden bg-none border-none text-white text-2xl cursor-pointer z-[1001] p-2"
        onClick={toggleMenu}
        aria-label="Toggle navigation"
      >
        <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
      </button>
      
      <nav
        className={`
          flex gap-8 items-center
          max-lg:fixed max-lg:top-0 max-lg:w-[70%] max-lg:max-w-[300px] max-lg:h-screen
          max-lg:bg-dark/[0.98] max-lg:flex-col max-lg:justify-center max-lg:p-8
          max-lg:transition-all max-lg:duration-300 max-lg:z-[1000]
          ${isMenuOpen ? 'max-lg:right-0' : 'max-lg:-right-full'}
        `}
      >
        <Link
          to="/"
          className={`nav-link ${isActive('/') ? 'active' : ''}`}
          onClick={closeMenu}
        >
          Home
        </Link>
        <Link
          to="/about"
          className={`nav-link ${isActive('/about') ? 'active' : ''}`}
          onClick={closeMenu}
        >
          About
        </Link>
        <Link
          to="/chat"
          className={`nav-link ${isActive('/chat') ? 'active' : ''}`}
          onClick={closeMenu}
        >
          Chat
        </Link>
        <Link
          to="/publications"
          className={`nav-link ${isActive('/publications') ? 'active' : ''}`}
          onClick={closeMenu}
        >
          Publications
        </Link>
        <Link
          to="/resources"
          className={`nav-link ${isActive('/resources') ? 'active' : ''}`}
          onClick={closeMenu}
        >
          Resources
        </Link>
      </nav>

      {/* Mobile overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-[999] lg:hidden"
          onClick={closeMenu}
        ></div>
      )}
    </header>
  );
};

export default Header;
