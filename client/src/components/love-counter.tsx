import { useState, useEffect } from 'react';

const LoveCounter = () => {
  const [timeData, setTimeData] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  // 设置你们在一起的开始日期 (可以修改为你们的特殊日期)
  const startDate = new Date('2023-03-14T00:00:00');

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date();
      const timeDiff = now.getTime() - startDate.getTime();
      
      const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);
      
      setTimeData({ days, hours, minutes, seconds });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-center py-16 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10" data-testid="love-counter">
      <h3 className="text-3xl font-romantic font-bold gradient-text mb-8" data-testid="counter-title">
        ⏰ 我们相爱的时光
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto" data-testid="counter-grid">
        <div className="bg-card p-6 rounded-xl shadow-lg glass-effect" data-testid="counter-days">
          <div className="text-3xl font-romantic font-bold gradient-text">{timeData.days}</div>
          <div className="text-muted-foreground text-sm mt-2">天</div>
        </div>
        <div className="bg-card p-6 rounded-xl shadow-lg glass-effect" data-testid="counter-hours">
          <div className="text-3xl font-romantic font-bold gradient-text">{timeData.hours}</div>
          <div className="text-muted-foreground text-sm mt-2">小时</div>
        </div>
        <div className="bg-card p-6 rounded-xl shadow-lg glass-effect" data-testid="counter-minutes">
          <div className="text-3xl font-romantic font-bold gradient-text">{timeData.minutes}</div>
          <div className="text-muted-foreground text-sm mt-2">分钟</div>
        </div>
        <div className="bg-card p-6 rounded-xl shadow-lg glass-effect" data-testid="counter-seconds">
          <div className="text-3xl font-romantic font-bold gradient-text animate-heart-beat">{timeData.seconds}</div>
          <div className="text-muted-foreground text-sm mt-2">秒</div>
        </div>
      </div>
      <p className="text-muted-foreground mt-6 text-lg" data-testid="counter-message">
        ✨ 每一秒都因为你而珍贵 ✨
      </p>
    </div>
  );
};

export default LoveCounter;