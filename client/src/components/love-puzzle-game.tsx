import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';

/**
 * 爱情拼图互动小游戏组件
 * 用户需要点击并匹配爱情相关的词语，增强互动体验
 */
const LovePuzzleGame = () => {
  // 游戏状态
  const [gameStarted, setGameStarted] = useState(false);
  const [matchedPairs, setMatchedPairs] = useState(0);
  const [moves, setMoves] = useState(0);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [cards, setCards] = useState<Array<{ id: number; text: string; matched: boolean; flipped: boolean }>>([]);
  const [showResult, setShowResult] = useState(false);
  const [resultMessage, setResultMessage] = useState('');

  // 拼图内容 - 爱情相关的配对词语
  const puzzleItems = [
    { word1: '💝 爱心', word2: '❤️ 爱情' },
    { word1: '🌸 花朵', word2: '🌺 浪漫' },
    { word1: '🌙 月亮', word2: '⭐ 星星' },
    { word1: '👫 我们', word2: '💑 永远' },
    { word1: '💕 喜欢', word2: '💖 爱你' },
    { word1: '🌟 相遇', word2: '💫 缘分' }
  ];

  // 初始化游戏
  const initializeGame = () => {
    // 创建卡片数组
    let allCards: Array<{ id: number; text: string; matched: boolean; flipped: boolean }> = [];
    let id = 0;
    
    // 为每对词语创建两张卡片
    puzzleItems.forEach((item, index) => {
      allCards.push({
        id: id++, 
        text: item.word1, 
        matched: false, 
        flipped: false,
      });
      allCards.push({
        id: id++, 
        text: item.word2, 
        matched: false, 
        flipped: false,
      });
    });

    // 洗牌
    allCards.sort(() => Math.random() - 0.5);
    
    // 重置游戏状态
    setCards(allCards);
    setMatchedPairs(0);
    setMoves(0);
    setFlippedCards([]);
    setShowResult(false);
  };

  // 开始游戏
  const startGame = () => {
    setGameStarted(true);
    initializeGame();
  };

  // 处理卡片点击
  const handleCardClick = (cardIndex: number) => {
    // 如果卡片已经匹配或翻转，或者已经有两张卡片翻转，则不处理
    if (cards[cardIndex].matched || cards[cardIndex].flipped || flippedCards.length >= 2) {
      return;
    }

    // 创建新的卡片状态
    const newCards = [...cards];
    newCards[cardIndex].flipped = true;
    
    // 更新翻转的卡片索引
    const newFlippedCards = [...flippedCards, cardIndex];
    
    setCards(newCards);
    setFlippedCards(newFlippedCards);
    
    // 如果翻转了两张卡片，检查是否匹配
    if (newFlippedCards.length === 2) {
      setMoves(prev => prev + 1);
      
      // 延迟检查，让玩家看到两张卡片
      setTimeout(() => {
        checkMatch(newFlippedCards[0], newFlippedCards[1]);
      }, 1000);
    }
  };

  // 检查两张卡片是否匹配
  const checkMatch = (index1: number, index2: number) => {
    const card1 = cards[index1];
    const card2 = cards[index2];
    
    // 找到卡片对应的配对索引
    const pairIndex1 = Math.floor((card1.id / 2));
    const pairIndex2 = Math.floor((card2.id / 2));
    
    const isMatch = pairIndex1 === pairIndex2;
    
    // 创建新的卡片状态
    const newCards = [...cards];
    
    if (isMatch) {
      // 匹配成功
      newCards[index1].matched = true;
      newCards[index2].matched = true;
      
      // 触发爱心爆炸效果
      if ((window as any).createHeartBurst) {
        (window as any).createHeartBurst(3);
      }
      
      // 更新匹配对数
      const newMatchedPairs = matchedPairs + 1;
      setMatchedPairs(newMatchedPairs);
      
      // 检查游戏是否结束
      if (newMatchedPairs === puzzleItems.length) {
        endGame();
      }
    } else {
      // 不匹配，翻回卡片
      newCards[index1].flipped = false;
      newCards[index2].flipped = false;
    }
    
    setCards(newCards);
    setFlippedCards([]);
  };

  // 游戏结束处理
  const endGame = () => {
    // 根据移动次数生成结果消息
    let message = '';
    if (moves <= 10) {
      message = `太棒了！你只用了 ${moves} 步就完成了爱情拼图！💕`;
    } else if (moves <= 15) {
      message = `真不错！你用了 ${moves} 步完成了爱情拼图！💖`;
    } else {
      message = `完成了！你用了 ${moves} 步完成了爱情拼图！继续加油哦！💝`;
    }
    
    setResultMessage(message);
    setShowResult(true);
    
    // 触发爱心雨效果
    if ((window as any).createHeartRain) {
      (window as any).createHeartRain();
    }
  };

  // 重新开始游戏
  const restartGame = () => {
    initializeGame();
    setShowResult(false);
  };

  return (
    <div className="max-w-4xl mx-auto mt-16" data-testid="love-puzzle-game">
      <h3 className="text-3xl font-romantic font-bold gradient-text mb-8 text-center" data-testid="game-title">
        💕 爱情拼图游戏 💕
      </h3>
      
      {!gameStarted ? (
        // 游戏开始界面
        <div className="bg-card p-8 rounded-xl shadow-lg glass-effect text-center">
          <p className="text-muted-foreground mb-6" data-testid="game-instruction">
            匹配爱情相关的词语，感受我们之间的默契吧！
          </p>
          <Button
            onClick={startGame}
            className="bg-gradient-to-r from-primary to-accent text-primary-foreground px-8 py-3 rounded-full text-lg font-medium hover:shadow-lg transform hover:scale-105 transition-all duration-300"
            data-testid="start-game-button"
          >
            开始游戏 🎮
          </Button>
        </div>
      ) : (
        // 游戏界面
        <div className="space-y-6">
          {/* 游戏信息 */}
          <div className="bg-card p-4 rounded-lg shadow glass-effect flex justify-between items-center" data-testid="game-info">
            <p className="text-sm text-muted-foreground">
              匹配数: <span className="font-medium text-primary">{matchedPairs}/{puzzleItems.length}</span>
            </p>
            <p className="text-sm text-muted-foreground">
              移动次数: <span className="font-medium text-primary">{moves}</span>
            </p>
          </div>
          
          {/* 卡片网格 */}
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-4" data-testid="card-grid">
            {cards.map((card, index) => (
              <div
                key={card.id}
                onClick={(e) => {
                  handleCardClick(index);
                  // 确保事件冒泡到文档级别，以便触发全局的情话弹窗
                  // 这里不使用 e.stopPropagation()
                }}
                className={`
                  aspect-square flex items-center justify-center p-4 rounded-xl cursor-pointer transition-all duration-300
                  ${card.flipped || card.matched 
                    ? 'bg-card shadow-md transform scale-100' 
                    : 'bg-gradient-to-r from-primary/80 to-accent/80 hover:shadow-lg transform hover:scale-105'}
                  ${card.matched ? 'animate-pulse' : ''}
                `}
                data-testid={`card-${index}`}
              >
                {card.flipped || card.matched ? (
                  <span className="text-center font-romantic">{card.text}</span>
                ) : (
                  <span className="text-2xl">?</span>
                )}
              </div>
            ))}
          </div>
          
          {/* 结果弹窗 */}
          {showResult && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
              <div className="bg-card p-8 rounded-xl shadow-xl max-w-md mx-4 text-center glass-effect" data-testid="game-result">
                <div className="text-4xl mb-4">🎉</div>
                <p className="text-lg font-romantic mb-6" data-testid="result-message">
                  {resultMessage}
                </p>
                <Button
                  onClick={restartGame}
                  className="bg-gradient-to-r from-primary to-accent text-primary-foreground px-8 py-3 rounded-full text-lg font-medium hover:shadow-lg transform hover:scale-105 transition-all duration-300"
                  data-testid="restart-game-button"
                >
                  再玩一次 🎯
                </Button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default LovePuzzleGame;