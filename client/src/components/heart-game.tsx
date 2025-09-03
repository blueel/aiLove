import { useState } from 'react';

const HeartGame = () => {
  const [gameMessage, setGameMessage] = useState("选择一个爱心，感受爱的魔法");

  const heartMessages = [
    "你是我的阳光 ☀️",
    "永远爱你 💖",
    "幸福的每一天 🌈",
    "甜蜜的回忆 🍯",
    "浪漫的约会 🌹",
    "温暖的怀抱 🤗",
    "美好的未来 ✨",
    "纯真的笑容 😊",
    "深情的凝视 👀",
    "心动的瞬间 💓"
  ];

  const handleHeartClick = () => {
    const randomMessage = heartMessages[Math.floor(Math.random() * heartMessages.length)];
    setGameMessage(randomMessage);
    
    // Create heart explosion effect
    if ((window as any).createHeartBurst) {
      (window as any).createHeartBurst(5);
    }
  };

  return (
    <div className="mt-16 text-center" data-testid="heart-game">
      <h3 className="text-2xl font-romantic font-semibold gradient-text mb-8" data-testid="game-title">
        互动小游戏
      </h3>
      <div className="max-w-md mx-auto bg-card p-8 rounded-xl shadow-lg glass-effect">
        <p className="text-muted-foreground mb-6" data-testid="game-instruction">
          点击爱心，许下我们的心愿
        </p>
        <div className="grid grid-cols-5 gap-4" data-testid="heart-grid">
          {Array.from({ length: 10 }, (_, i) => (
            <button
              key={i}
              onClick={handleHeartClick}
              className="text-3xl p-2 rounded-full hover:bg-muted transition-all duration-300 transform hover:scale-110"
              data-testid={`heart-button-${i}`}
            >
              💝
            </button>
          ))}
        </div>
        <p 
          className="text-sm text-primary mt-4 animate-fade-in-up"
          data-testid="game-message"
        >
          {gameMessage}
        </p>
      </div>
    </div>
  );
};

export default HeartGame;
