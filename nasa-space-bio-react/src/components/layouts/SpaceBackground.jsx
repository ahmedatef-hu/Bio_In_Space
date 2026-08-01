import { useEffect } from 'react';

const SpaceBackground = () => {
  useEffect(() => {
    // Create stars
    const starsContainer = document.querySelector('.stars');
    if (starsContainer) {
      for (let i = 0; i < 150; i++) {
        createStar(starsContainer);
      }
    }

    // Create shooting stars periodically
    const shootingStarInterval = setInterval(() => {
      createShootingStar();
    }, 8000);

    return () => {
      clearInterval(shootingStarInterval);
    };
  }, []);

  const createStar = (container) => {
    const star = document.createElement('div');
    star.className = 'star';
    
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const size = 1 + Math.random() * 2;
    const opacity = 0.2 + Math.random() * 0.5;
    
    star.style.cssText = `
      left: ${x}%;
      top: ${y}%;
      width: ${size}px;
      height: ${size}px;
      opacity: ${opacity};
    `;
    
    container.appendChild(star);
  };

  const createShootingStar = () => {
    const starsContainer = document.querySelector('.stars');
    if (!starsContainer) return;

    const shootingStar = document.createElement('div');
    shootingStar.className = 'shooting-star';
    
    const startX = 100 + Math.random() * 20;
    const startY = Math.random() * 50;
    const angle = -30 + Math.random() * 60;
    const length = 30 + Math.random() * 70;
    
    shootingStar.style.cssText = `
      left: ${startX}%;
      top: ${startY}%;
      width: ${length}px;
      transform: rotate(${angle}deg);
    `;
    
    starsContainer.appendChild(shootingStar);
    
    setTimeout(() => {
      shootingStar.remove();
    }, 1000);
  };

  return (
    <div className="space-bg bg-darker">
      <div className="stars">
        {/* Asteroids */}
        <div className="asteroid" style={{ top: '30%', left: '25%' }}></div>
        <div className="asteroid" style={{ top: '70%', left: '75%', width: '8px', height: '8px' }}></div>
        <div className="asteroid" style={{ top: '85%', left: '15%', width: '6px', height: '6px' }}></div>
        
        {/* Comet */}
        <div className="comet"></div>
      </div>
    </div>
  );
};

export default SpaceBackground;
