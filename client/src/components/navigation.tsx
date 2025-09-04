import { useState, useRef, useEffect } from 'react';

const Navigation = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.3; // 设置音量为30%
    }
  }, []);

  const handleMusicToggle = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(console.error);
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleNavClick = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <nav className="fixed top-0 w-full z-50 glass-effect" data-testid="navigation">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div 
            className="text-2xl font-romantic font-bold gradient-text logo-clickable" 
            data-testid="logo"
            onClick={() => {
              // 隐藏彩蛋：连续点击logo 5次触发爱心爆炸
              const logoElement = document.querySelector('[data-testid="logo"]');
              if (logoElement) {
                let clicks = parseInt(logoElement.getAttribute('data-clicks') || '0');
                clicks++;
                logoElement.setAttribute('data-clicks', clicks.toString());
                
                if (clicks >= 5) {
                  if ((window as any).createHeartBurst) {
                    (window as any).createHeartBurst(15);
                  }
                  logoElement.setAttribute('data-clicks', '0');
                }
              }
            }}
            title="💡 试试连续点击我..."
          >
            💕 绾和飞絮的爱情小屋
          </div>
          <div className="hidden md:flex space-x-8">
            <button 
              onClick={() => handleNavClick('#home')} 
              className="text-muted-foreground hover:text-primary transition-colors duration-300"
              data-testid="nav-home"
            >
              首页
            </button>
            {/* <button 
              onClick={() => handleNavClick('#timeline')} 
              className="text-muted-foreground hover:text-primary transition-colors duration-300"
              data-testid="nav-timeline"
            >
              时光轴
            </button> */} {/* 隐藏时光轴导航按钮 */}
            <button 
              onClick={() => handleNavClick('#gallery')} 
              className="text-muted-foreground hover:text-primary transition-colors duration-300"
              data-testid="nav-gallery"
            >
              回忆相册
            </button>
            <button 
              onClick={() => handleNavClick('#declaration')} 
              className="text-muted-foreground hover:text-primary transition-colors duration-300"
              data-testid="nav-declaration"
            >
              爱的宣言
            </button>
          </div>
          {/* Music Player */}
          <div className="flex items-center space-x-3">
            <div 
              className={`music-visualizer transition-opacity duration-300 ${isPlaying ? 'opacity-100' : 'opacity-50'}`}
              data-testid="music-visualizer"
            >
              <div className="music-bar"></div>
              <div className="music-bar"></div>
              <div className="music-bar"></div>
              <div className="music-bar"></div>
              <div className="music-bar"></div>
            </div>
            <button 
              onClick={handleMusicToggle}
              className="text-primary hover:text-accent transition-colors duration-300"
              data-testid="music-toggle"
            >
              {isPlaying ? (
                <i className="fas fa-pause text-xl"></i>
              ) : (
                <i className="fas fa-music text-xl"></i>
              )}
            </button>
          </div>
        </div>
      </div>
      
      {/* 隐藏的音频元素 */}
      <audio 
        ref={audioRef}
        loop
        data-testid="background-music"
      >
        <source src="data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+D2xoEyBCl+yvf..." />
        <source src="https://www.soundjay.com/misc/sounds-1222.mp3" type="audio/mpeg" />
        您的浏览器不支持音频播放。
      </audio>
    </nav>
  );
};

export default Navigation;
