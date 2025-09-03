import { useEffect, useRef } from 'react';

const FloatingHearts = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const createFloatingHeart = () => {
      if (!containerRef.current) return;
      
      const heart = document.createElement('div');
      heart.className = 'floating-heart';
      heart.innerHTML = '💖';
      heart.style.left = Math.random() * window.innerWidth + 'px';
      heart.style.top = window.innerHeight + 'px';
      heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
      heart.style.animationDuration = (Math.random() * 3 + 2) + 's';
      
      containerRef.current.appendChild(heart);
      
      // Animate heart floating up
      let position = window.innerHeight;
      const animation = setInterval(() => {
        position -= 2;
        heart.style.top = position + 'px';
        heart.style.opacity = String(position / window.innerHeight);
        
        if (position < -50) {
          clearInterval(animation);
          if (containerRef.current && containerRef.current.contains(heart)) {
            containerRef.current.removeChild(heart);
          }
        }
      }, 50);
    };

    // Create floating hearts periodically
    const interval = setInterval(createFloatingHeart, 3000);
    
    return () => {
      clearInterval(interval);
    };
  }, []);

  const createBurstOfHearts = (count: number = 10) => {
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        if (!containerRef.current) return;
        
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.innerHTML = ['💖', '💕', '💓', '💗', '💝', '💘', '💞', '💌', '🌹', '✨'][Math.floor(Math.random() * 10)];
        heart.style.left = Math.random() * window.innerWidth + 'px';
        heart.style.top = window.innerHeight / 2 + 'px';
        heart.style.fontSize = (Math.random() * 30 + 25) + 'px';
        
        containerRef.current.appendChild(heart);
        
        setTimeout(() => {
          if (containerRef.current && containerRef.current.contains(heart)) {
            containerRef.current.removeChild(heart);
          }
        }, 3000);
      }, i * 100);
    }
  };

  const createHeartRain = () => {
    for (let i = 0; i < 20; i++) {
      setTimeout(() => {
        if (!containerRef.current) return;
        
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.innerHTML = ['💖', '💕', '💓', '💗', '💝', '💘', '💞', '💌'][Math.floor(Math.random() * 8)];
        heart.style.left = Math.random() * window.innerWidth + 'px';
        heart.style.top = '-50px';
        heart.style.fontSize = (Math.random() * 25 + 20) + 'px';
        heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
        
        containerRef.current.appendChild(heart);
        
        // Animate heart falling down
        let position = -50;
        const fallSpeed = Math.random() * 3 + 2;
        const animation = setInterval(() => {
          position += fallSpeed;
          heart.style.top = position + 'px';
          
          if (position > window.innerHeight + 50) {
            clearInterval(animation);
            if (containerRef.current && containerRef.current.contains(heart)) {
              containerRef.current.removeChild(heart);
            }
          }
        }, 50);
      }, i * 200);
    }
  };

  // Expose functions globally for use by other components
  (window as any).createHeartBurst = createBurstOfHearts;
  (window as any).createHeartRain = createHeartRain;

  return <div ref={containerRef} className="floating-hearts" data-testid="floating-hearts-container" />;
};

export default FloatingHearts;
