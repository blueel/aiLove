import { useState, useEffect } from 'react';

const EasterEggs = () => {
  const [showSecretMessage, setShowSecretMessage] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [starClicks, setStarClicks] = useState(0);

  useEffect(() => {
    // 监听键盘事件，输入"LOVE"会触发特殊效果
    let loveSequence = '';
    const handleKeyPress = (e: KeyboardEvent) => {
      loveSequence += e.key.toUpperCase();
      if (loveSequence.endsWith('LOVE')) {
        triggerLoveExplosion();
        loveSequence = '';
      }
      // 保持序列不太长
      if (loveSequence.length > 10) {
        loveSequence = loveSequence.slice(-4);
      }
    };

    document.addEventListener('keypress', handleKeyPress);
    return () => document.removeEventListener('keypress', handleKeyPress);
  }, []);

  const triggerLoveExplosion = () => {
    if ((window as any).createHeartBurst) {
      (window as any).createHeartBurst(15);
    }
    
    // 显示秘密消息
    setShowSecretMessage(true);
    setTimeout(() => setShowSecretMessage(false), 3000);
  };

  const handleLogoClick = () => {
    setClickCount(prev => prev + 1);
    
    if (clickCount >= 4) {
      triggerLoveExplosion();
      setClickCount(0);
    }
  };

  const handleStarClick = () => {
    setStarClicks(prev => prev + 1);
    
    if (starClicks >= 2) {
      if ((window as any).createHeartRain) {
        (window as any).createHeartRain();
      }
      setStarClicks(0);
    } else {
      if ((window as any).createHeartBurst) {
        (window as any).createHeartBurst(3);
      }
    }
  };

  return (
    <>
      {/* 隐藏的可点击logo彩蛋 */}
      <style>{`
        .logo-clickable {
          cursor: pointer;
          user-select: none;
        }
        
        .secret-stars {
          position: fixed;
          top: 20%;
          right: 5%;
          z-index: 40;
          cursor: pointer;
          user-select: none;
        }
      `}</style>
      
      {/* 可点击的星星彩蛋 */}
      <div 
        className="secret-stars animate-sparkle"
        onClick={handleStarClick}
        data-testid="secret-star"
        title="点击我试试看..."
      >
        ⭐
      </div>
      
      {/* 秘密消息显示 */}
      {showSecretMessage && (
        <div 
          className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-card p-6 rounded-xl shadow-xl z-50 glass-effect animate-fade-in-up"
          data-testid="secret-message"
        >
          <div className="text-center">
            <div className="text-4xl mb-3">🎉</div>
            <p className="text-lg font-romantic gradient-text font-bold">
              恭喜发现隐藏彩蛋！
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              你的细心让爱情更加甜蜜 💕
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default EasterEggs;