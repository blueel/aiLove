import { useState } from 'react';
import { Button } from '@/components/ui/button';

const LoveQuotesGenerator = () => {
  const [currentQuote, setCurrentQuote] = useState("点击按钮，看看我想对你说什么 💕");
  const [isAnimating, setIsAnimating] = useState(false);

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

  const generateQuote = () => {
    setIsAnimating(true);
    
    setTimeout(() => {
      const randomQuote = loveQuotes[Math.floor(Math.random() * loveQuotes.length)];
      setCurrentQuote(randomQuote);
      setIsAnimating(false);
      
      // Trigger heart burst effect
      if ((window as any).createHeartBurst) {
        (window as any).createHeartBurst(3);
      }
    }, 300);
  };

  return (
    <div className="max-w-2xl mx-auto text-center py-12" data-testid="love-quotes-generator">
      <h3 className="text-3xl font-romantic font-bold gradient-text mb-8" data-testid="quotes-title">
        💌 情话生成器
      </h3>
      
      <div className="bg-card p-8 rounded-xl shadow-lg glass-effect mb-8" data-testid="quote-display">
        <p 
          className={`text-lg leading-relaxed text-center min-h-[3rem] flex items-center justify-center transition-all duration-300 ${isAnimating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}
          data-testid="quote-text"
        >
          {currentQuote}
        </p>
      </div>
      
      <Button
        onClick={generateQuote}
        className="bg-gradient-to-r from-primary to-accent text-primary-foreground px-8 py-3 rounded-full text-lg font-medium hover:shadow-lg transform hover:scale-105 transition-all duration-300"
        disabled={isAnimating}
        data-testid="generate-quote-button"
      >
        {isAnimating ? (
          <>
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
            正在准备...
          </>
        ) : (
          <>
            💕 给我一句情话
          </>
        )}
      </Button>
      
      <p className="text-sm text-muted-foreground mt-4" data-testid="quotes-subtitle">
        每一句都是我内心最真挚的表达
      </p>
    </div>
  );
};

export default LoveQuotesGenerator;