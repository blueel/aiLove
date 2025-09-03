import { useState, useEffect } from 'react';
import FloatingHearts from '@/components/floating-hearts';
import Navigation from '@/components/navigation';
import HeroSection from '@/components/hero-section';
import LoveCounter from '@/components/love-counter';
import LoveTimeline from '@/components/love-timeline';
import PhotoGallery from '@/components/photo-gallery';
import LoveDeclaration from '@/components/love-declaration';
import LoveQuotesGenerator from '@/components/love-quotes-generator';
import SurpriseModal from '@/components/surprise-modal';
import PersonalizationModal from '@/components/personalization-modal';
import EasterEggs from '@/components/easter-eggs';

const Home = () => {
  const [showSurprise, setShowSurprise] = useState(false);
  const [showPersonalization, setShowPersonalization] = useState(false);
  const [girlfriendName, setGirlfriendName] = useState('');

  useEffect(() => {
    // 检查是否已经设置过名字
    const savedName = localStorage.getItem('girlfriendName');
    if (savedName) {
      setGirlfriendName(savedName);
    } else {
      // 如果没有设置过名字，显示个性化弹窗
      setTimeout(() => setShowPersonalization(true), 2000);
    }
  }, []);

  const handleShowSurprise = () => {
    setShowSurprise(true);
    
    // Create burst of hearts
    if ((window as any).createHeartBurst) {
      (window as any).createHeartBurst(10);
    }
  };

  const handleCloseSurprise = () => {
    setShowSurprise(false);
  };

  const handleSaveName = (name: string) => {
    setGirlfriendName(name);
    localStorage.setItem('girlfriendName', name);
  };

  const handleClosePersonalization = () => {
    setShowPersonalization(false);
  };

  useEffect(() => {
    // Add scroll-triggered animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          (entry.target as HTMLElement).style.animation = 'fadeInUp 0.8s ease-out';
        }
      });
    }, observerOptions);

    // Observe timeline items and gallery items
    const timelineItems = document.querySelectorAll('#timeline .space-y-16 > div, #gallery .grid > div');
    timelineItems.forEach(el => {
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen" data-testid="home-page">
      <FloatingHearts />
      <EasterEggs />
      <Navigation />
      <HeroSection 
        onShowSurprise={handleShowSurprise} 
        girlfriendName={girlfriendName}
      />
      <LoveCounter />
      <LoveTimeline />
      <PhotoGallery />
      <LoveDeclaration />
      <LoveQuotesGenerator />
      
      {/* Footer */}
      <footer className="py-12 bg-muted" data-testid="footer">
        <div className="container mx-auto px-6 text-center">
          <div className="text-3xl font-romantic font-bold gradient-text mb-4">
            💕 Forever Love 💕
          </div>
          <p className="text-muted-foreground">
            {girlfriendName ? `愿我和${girlfriendName}的爱情故事永远精彩，直到永远` : '愿我们的爱情故事永远精彩，直到永远'}
          </p>
          <button 
            onClick={() => setShowPersonalization(true)}
            className="mt-4 text-primary hover:text-accent transition-colors text-sm"
            data-testid="settings-button"
          >
            ⚙️ 个性化设置
          </button>
        </div>
      </footer>

      <SurpriseModal isOpen={showSurprise} onClose={handleCloseSurprise} />
      <PersonalizationModal 
        isOpen={showPersonalization} 
        onClose={handleClosePersonalization}
        onSave={handleSaveName}
        currentName={girlfriendName}
      />
    </div>
  );
};

export default Home;
