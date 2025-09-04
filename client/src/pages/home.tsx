import { useState, useEffect } from 'react';
import FloatingHearts from '@/components/floating-hearts';
import Navigation from '@/components/navigation';
import HeroSection from '@/components/hero-section';
import LoveCounter from '@/components/love-counter';
import LoveTimeline from '@/components/love-timeline';
import PhotoGallery from '@/components/photo-gallery'; // 美好回忆相册
import LoveDeclaration from '@/components/love-declaration';
import LoveQuotesGenerator from '@/components/love-quotes-generator';
import LovePuzzleGame from '@/components/love-puzzle-game';
import LoveQuizGame from '@/components/love-quiz-game';
import SurpriseModal from '@/components/surprise-modal';
import PersonalizationModal from '@/components/personalization-modal';
import EasterEggs from '@/components/easter-eggs';
import LoveQuotePopover from '@/components/love-quote-popover';
import VipModal from '@/components/vip-modal';
import VipExclusiveFeatures from '@/components/vip-exclusive-features';

const Home = () => {
  const [showSurprise, setShowSurprise] = useState(false);
  const [showPersonalization, setShowPersonalization] = useState(false);
  const [girlfriendName, setGirlfriendName] = useState('');
  const [clickCount, setClickCount] = useState(0);
  // 控制情话弹窗的状态
  const [showQuotePopover, setShowQuotePopover] = useState(false);
  const [currentQuote, setCurrentQuote] = useState('');
  const [quotePosition, setQuotePosition] = useState({ x: 0, y: 0 });
  // 控制VIP功能的状态
  const [showVipModal, setShowVipModal] = useState(false);
  const [showVipFeatures, setShowVipFeatures] = useState(false);
  const [isVipVerified, setIsVipVerified] = useState(false);
  // 控制VIP弹窗关闭后的状态，用于实现点击六次再次打开
  const [showVipModalAfterClose, setShowVipModalAfterClose] = useState(false);
  // 跟踪关闭后的点击次数
  const [clicksAfterVipClose, setClicksAfterVipClose] = useState(0);

  // 从love-quotes-generator.tsx中复用的情话列表
  const loveQuotes = [
    "你是我见过的最美的风景，无论走到哪里都想和你在一起 🌸",
    "如果有一天我老了，我希望是因为爱你而老的 💖",
    "你笑起来的样子，是我见过最美的花开 😊",
    "愿我们的爱情像星空一样永恒，像海洋一样深沉 ⭐",
    "每个清晨因为你而美好，每个夜晚因为你而温暖 🌅",
    "你是我心中最亮的那颗星，指引着我前进的方向 ✨",
    "遇见你是我最大的幸运，爱上你是我最美的决定 🍀",
    "想和你一起看日出日落，一起数星星看月亮 🌙",
    "你的每一个笑容都是我心中最珍贵的宝藏 💎",
    "愿我们白首不相离，温暖如初的爱恋永不改变 👫",
    "你是我的四季，春天的温暖，夏天的热情，秋天的浪漫，冬天的依靠 🌺",
    "在你眼中我看到了整个世界，那里有我们的未来 👀",
    "想和你十指相扣，一起走过人生的每一个春夏秋冬 🤝",
    "你是我心中永远的小公主，我愿意做你永远的骑士 👑"
  ];

  useEffect(() => {
    // 检查是否已经设置过名字
    const savedName = localStorage.getItem('girlfriendName');
    if (savedName) {
      setGirlfriendName(savedName);
    }
    
    // 检查是否已经验证过VIP
    const savedVipStatus = localStorage.getItem('isVipVerified');
    if (savedVipStatus === 'true') {
      setIsVipVerified(true);
    }
  }, []);

  // 添加点击事件监听
  useEffect(() => {
    const handlePageClick = (e: MouseEvent) => {
      // 生成随机情话并显示弹窗
      const randomQuote = loveQuotes[Math.floor(Math.random() * loveQuotes.length)];
      setCurrentQuote(randomQuote);
      setQuotePosition({ x: e.clientX, y: e.clientY });
      setShowQuotePopover(true);

      setClickCount(prevCount => {
        const newCount = prevCount + 1;
        // 暂时隐藏点击6次显示个性化弹窗的逻辑
        /*
        // 当点击次数达到6次且还没有设置过名字时，显示个性化弹窗
        if (newCount === 6 && !localStorage.getItem('girlfriendName')) {
          setShowPersonalization(true);
        }
        */
        return newCount;
      });
      
      // VIP弹窗自动打开逻辑已禁用
    };

    // 为整个页面添加点击事件监听
    document.addEventListener('click', handlePageClick);

    // 组件卸载时移除事件监听
    return () => {
      document.removeEventListener('click', handlePageClick);
    };
  }, [showVipModalAfterClose, isVipVerified, loveQuotes]);

  // 关闭情话弹窗
  const handleCloseQuotePopover = () => {
    setShowQuotePopover(false);
  };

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

  // 打开VIP弹窗
  const handleOpenVipModal = () => {
    setShowVipModal(true);
  };

  // 处理VIP验证成功
  const handleVipVerified = () => {
    setIsVipVerified(true);
    localStorage.setItem('isVipVerified', 'true');
    setShowVipFeatures(true);
    
    // 触发爱心爆炸效果
    if ((window as any).createHeartBurst) {
      (window as any).createHeartBurst(20);
    }
  };

  // 关闭VIP功能页面
  const handleCloseVipFeatures = () => {
    setShowVipFeatures(false);
  };

  // 关闭VIP弹窗并设置状态以启用再次打开功能
  const handleCloseVipModal = () => {
    setShowVipModal(false);
    setShowVipModalAfterClose(true);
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
      {/* <LoveTimeline /> */} {/* 隐藏爱情时光轴 */}
      <PhotoGallery /> {/* 美好回忆相册 */}
      <LoveDeclaration />
      <LoveQuotesGenerator />
      <LovePuzzleGame />
      <LoveQuizGame />
      
      {/* VIP功能按钮 - 根据VIP状态显示不同内容 */}
      <div className="container mx-auto px-6 py-12 text-center">
        {!isVipVerified ? (
          // 未验证VIP时显示解锁按钮
          <>
            <button
              onClick={handleOpenVipModal}
              className="px-8 py-3 rounded-full bg-gradient-to-r from-primary to-accent text-white font-medium hover:shadow-lg transition-all transform hover:scale-105"
              data-testid="vip-entry-button"
            >
              🔒 解锁VIP功能 🔒
            </button>
            <p className="mt-4 text-sm text-muted-foreground">
              输入VIP码解锁更多浪漫互动功能和独家小游戏
            </p>
          </>
        ) : (
          // 已验证VIP时显示进入按钮
          <>
            <button
              onClick={() => setShowVipFeatures(true)}
              className="px-8 py-3 rounded-full bg-gradient-to-r from-primary to-accent text-white font-medium hover:shadow-lg transition-all transform hover:scale-105"
              data-testid="vip-access-button"
            >
              🎁 进入VIP页面 🎁
            </button>
            <p className="mt-4 text-sm text-muted-foreground">
              享受您的VIP特权，体验更多独家浪漫功能
            </p>
          </>
        )}
      </div>
      
      {/* Footer */}
      <footer className="py-12 bg-muted" data-testid="footer">
        <div className="container mx-auto px-6 text-center">
          <div className="text-3xl font-romantic font-bold gradient-text mb-4">
            💕 Forever Love 💕
          </div>
          <p className="text-muted-foreground mb-6">
            {girlfriendName ? `愿我和${girlfriendName}的爱情故事永远精彩，直到永远` : '愿我们的爱情故事永远精彩，直到永远'}
          </p>
          
          {/* 底部VIP按钮已移除 */}
          {/* 暂时隐藏个性化设置按钮 */}
          {/* <button 
            onClick={() => setShowPersonalization(true)}
            className="mt-4 text-primary hover:text-accent transition-colors text-sm"
            data-testid="settings-button"
          >
            ⚙️ 个性化设置
          </button> */}
        </div>
      </footer>

      <SurpriseModal isOpen={showSurprise} onClose={handleCloseSurprise} />
      {/* 暂时隐藏个性化设置弹窗 */}
      {/* <PersonalizationModal 
        isOpen={showPersonalization} 
        onClose={handleClosePersonalization}
        onSave={handleSaveName}
        currentName={girlfriendName}
      /> */}
      <VipModal 
        isOpen={showVipModal} 
        onClose={handleCloseVipModal}
        onVipVerified={handleVipVerified}
      />
      {showVipFeatures && (
        <VipExclusiveFeatures onClose={handleCloseVipFeatures} />
      )}
      <LoveQuotePopover
        isVisible={showQuotePopover}
        quote={currentQuote}
        position={quotePosition}
        onClose={handleCloseQuotePopover}
      />
    </div>
  );
};

export default Home;
