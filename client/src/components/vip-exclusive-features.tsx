import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { HeartHandshake, Sparkles, HeartPulse, Gift, Music, MessageSquareHeart } from 'lucide-react';

interface VipExclusiveFeaturesProps {
  onClose: () => void;
}

/**
 * VIP专属功能组件
 * 包含额外的互动功能和小游戏，仅在VIP验证后显示
 */
const VipExclusiveFeatures = ({ onClose }: VipExclusiveFeaturesProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentGame, setCurrentGame] = useState('memory');
  const [gameProgress, setGameProgress] = useState<Record<string, any>>({});
  const [isDevAlertOpen, setIsDevAlertOpen] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // 歌曲列表 - 包含名称和URL
  const songList = [
    { name: '小幸运', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
    { name: '01', url: '/source/music/01.mp3?t=' + new Date().getTime() },
    { name: '演员', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
    { name: '这世界那么多人', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3' },
  ];

  // 使用相对路径访问由服务器提供的静态音乐文件

  // 使用相对路径访问由服务器提供的静态音乐文件

  // 确保开发服务器能正确提供本地音乐文件
  // 注意：生产环境可能需要不同的文件路径处理方式

  // 备用音频URL（当主URL失败时使用）
  const backupSongUrl = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3';

  // 当前歌曲索引
  const [currentSongIndex, setCurrentSongIndex] = useState(0);

  // 上一首歌曲
  const handlePrevSong = () => {
    setCurrentSongIndex(prevIndex =>
      prevIndex === 0 ? songList.length - 1 : prevIndex - 1
    );
  };

  // 下一首歌曲
  const handleNextSong = () => {
    setCurrentSongIndex(prevIndex =>
      prevIndex === songList.length - 1 ? 0 : prevIndex + 1
    );
  };

  // 处理音频播放错误
  const handleAudioError = (error?: Error) => {
    console.error('音频播放错误详情:', error);
    console.error('当前音频URL:', audioRef.current?.src);
    console.error('尝试使用备用URL:', backupSongUrl);
    if (audioRef.current) {
      // 尝试使用备用URL
      audioRef.current.src = backupSongUrl;
      audioRef.current.load();
      if (gameProgress.isPlayingMusic) {
        audioRef.current.play().catch(backupError => {
          console.error('备用URL播放也失败:', backupError);
          alert(`播放失败: ${error?.message || '未知错误'}\n备用URL也失败: ${backupError?.message || '未知错误'}`);
        });
      }
    }
  };

  // 监听歌曲索引变化，切换歌曲
  useEffect(() => {
    if (audioRef.current) {
      // 暂停当前播放
      audioRef.current.pause();
      // 设置新的音频源
      audioRef.current.src = songList[currentSongIndex].url;
      // 加载新的音频
      audioRef.current.load();
      // 重置播放状态，等待用户点击播放按钮
      setGameProgress(prev => ({ ...prev, isPlayingMusic: false }));
    }
  }, [currentSongIndex]);

  // 确保播放操作由用户交互触发
  const handlePlayPause = () => {
    console.log('播放/暂停按钮被点击');
    console.log('当前播放状态:', gameProgress.isPlayingMusic);
    if (audioRef.current) {
      console.log('当前音频URL:', audioRef.current.src);
      if (gameProgress.isPlayingMusic) {
        console.log('执行暂停操作');
        audioRef.current.pause();
      } else {
        console.log('执行播放操作');
        audioRef.current.play().catch(error => {
          console.error('播放失败:', error);
          alert('播放失败，请稍后再试');
          handleAudioError(error);
        });
      }
    } else {
      console.error('音频元素未初始化');
    }
    triggerHeartAnimation();
  };

  // 组件挂载时显示动画
  useEffect(() => {
    setIsVisible(true);
    
    // 触发爱心雨效果
    if ((window as any).createHeartRain) {
      (window as any).createHeartRain(20);
    }
  }, []);

  // 爱心匹配游戏 - 完善版
  const handleMemoryMatchStart = () => {
    // 生成卡片数据 - 确保恰好3对不同的爱心
    const cardTypes = ['❤️', '💖', '💘', '💝', '💓', '💞'];
    
    // 随机选择3种不同的爱心
    const selectedTypes = [];
    while (selectedTypes.length < 3) {
      const randomIndex = Math.floor(Math.random() * cardTypes.length);
      const type = cardTypes[randomIndex];
      if (!selectedTypes.includes(type)) {
        selectedTypes.push(type);
      }
    }
    
    // 创建3对爱心（每种出现两次）
    const pairedTypes = selectedTypes.flatMap(type => [type, type]);
    
    // 随机排序
    const shuffledTypes = pairedTypes.sort(() => Math.random() - 0.5);

    setCurrentGame('memory');
    setGameProgress({
      memory: {
        cards: shuffledTypes.map((type, index) => ({
          id: index,
          type,
          flipped: false,
          matched: false
        })),
        flippedCards: [],
        matchedPairs: 0,
        totalPairs: 3,
        isCompleted: false,
        startTime: Date.now(),
        gameTime: 0,
        canClick: true
      }
    });
    
    // 触发游戏开始动画
    triggerHeartAnimation();
  };

  // 处理卡片点击
  const handleCardClick = (cardId: number) => {
    const memoryProgress = gameProgress.memory;

    // 如果不能点击、卡片已翻开或已匹配，则不处理
    if (!memoryProgress?.canClick || 
        memoryProgress.cards[cardId].flipped || 
        memoryProgress.cards[cardId].matched || 
        memoryProgress.flippedCards.length >= 2) {
      return;
    }

    // 翻转卡片
    const updatedCards = [...memoryProgress.cards];
    updatedCards[cardId].flipped = true;

    const updatedFlippedCards = [...memoryProgress.flippedCards, cardId];

    setGameProgress(prev => ({
      ...prev,
      memory: {
        ...prev.memory,
        cards: updatedCards,
        flippedCards: updatedFlippedCards
      }
    }));

    // 如果翻开了两张卡片，检查是否匹配
    if (updatedFlippedCards.length === 2) {
      const [card1Id, card2Id] = updatedFlippedCards;
      const card1 = updatedCards[card1Id];
      const card2 = updatedCards[card2Id];

      // 暂时禁用点击
      setGameProgress(prev => ({
        ...prev,
        memory: {
          ...prev.memory,
          canClick: false
        }
      }));

      if (card1.type === card2.type) {
        // 匹配成功
        setTimeout(() => {
          const matchedCards = [...updatedCards];
          matchedCards[card1Id].matched = true;
          matchedCards[card2Id].matched = true;

          const newMatchedPairs = memoryProgress.matchedPairs + 1;
          const isCompleted = newMatchedPairs === memoryProgress.totalPairs;
          const gameTime = isCompleted ? Date.now() - memoryProgress.startTime : 0;

          setGameProgress(prev => ({
            ...prev,
            memory: {
              ...prev.memory,
              cards: matchedCards,
              flippedCards: [],
              matchedPairs: newMatchedPairs,
              isCompleted,
              gameTime,
              canClick: true
            }
          }));

          // 触发匹配成功动画
          triggerHeartAnimation();

          // 如果游戏完成，触发庆祝动画
          if (isCompleted) {
            setTimeout(() => {
              if ((window as any).createHeartBurst) {
                (window as any).createHeartBurst(15);
              }
            }, 500);
          }
        }, 500);
      } else {
        // 匹配失败
        setTimeout(() => {
          const resetCards = [...updatedCards];
          resetCards[card1Id].flipped = false;
          resetCards[card2Id].flipped = false;

          setGameProgress(prev => ({
            ...prev,
            memory: {
              ...prev.memory,
              cards: resetCards,
              flippedCards: [],
              canClick: true
            }
          }));
        }, 1000);
      }
    }
  };

  // 重新开始游戏
  const handleRestartGame = () => {
    handleMemoryMatchStart();
  };

  // 爱情音乐播放器
  const handleMusicPlayer = () => {
    setIsDevAlertOpen(true);
  };

  // 禁用爱情消息生成器
  const handleLoveMessageGenerator = () => {
    // 空函数，不执行任何操作
    return;
  };

  // 触发爱心动画
  const triggerHeartAnimation = () => {
    if ((window as any).createHeartBurst) {
      (window as any).createHeartBurst(5);
    }
  };

  // 爱情连连看功能已移除
  // 相关的canvas引用和绘制逻辑已清理

  // 生成随机浪漫消息
  const generateRandomLoveMessage = () => {
    const messages = [
      "在千万人中遇见你，是我最美丽的意外。",
      "我爱你不是因为你是谁，而是因为和你在一起时我是谁。",
      "我想要的爱情，不是短暂的温柔，而是一生的守候。",
      "你是我生命中最美的风景，我愿用一生去欣赏。",
      "不管时间如何流逝，我对你的爱永远不变。",
      "世界上最幸福的事，就是和你一起慢慢变老。",
      "你的笑容是我每天最大的动力。",
      "谢谢你出现在我的生命里，让我明白了爱的真谛。"
    ];
    
    const randomIndex = Math.floor(Math.random() * messages.length);
    return messages[randomIndex];
  };

  // 爱情测试游戏逻辑
  const loveTestQuestions = [
    { question: "你和伴侣第一次见面的场景是什么？", options: ["咖啡厅", "朋友聚会", "工作场合", "偶然相遇"] },
    { question: "你最喜欢对方的哪个特质？", options: ["温柔", "幽默", "聪明", "善良"] },
    { question: "你们最常一起做的事情是什么？", options: ["看电影", "旅行", "做饭", "聊天"] },
    { question: "你觉得爱情中最重要的是什么？", options: ["信任", "沟通", "包容", "付出"] },
    { question: "你希望和对方一起去哪里旅行？", options: ["海边", "山区", "城市", "乡村"] }
  ];

  // 处理游戏完成
  const handleGameComplete = (gameType: string) => {
    setGameProgress(prev => ({
      ...prev,
      [gameType]: {
        ...prev[gameType],
        isCompleted: true
      }
    }));
    
    // 触发庆祝动画
    if ((window as any).createHeartBurst) {
      (window as any).createHeartBurst(10);
    }
  };

  // 阻止点击事件冒泡到document
  const handleRootClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  return (
    <div 
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/70 transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      onClick={handleRootClick}
    >
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <Card className="glass-effect border-none shadow-2xl animate-fade-in-up">
          <CardHeader className="relative">
            <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 text-5xl animate-bounce">
              💎
            </div>
            <CardTitle className="text-3xl font-romantic text-center gradient-text mt-8">
              VIP专属功能
            </CardTitle>
            <CardDescription className="text-center">
              恭喜您解锁了所有高级互动功能和小游戏！
            </CardDescription>
            
            {/* 关闭按钮 */}
            <Button 
              variant="ghost" 
              size="icon" 
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
              onClick={onClose}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </Button>
          </CardHeader>
          
          <CardContent>
            <Tabs defaultValue="games" className="w-full">
              <TabsList className="grid grid-cols-2 mb-6">
                <TabsTrigger value="games" className="data-[state=active]:bg-primary data-[state=active]:text-white">
                  <Gamepad className="w-4 h-4 mr-2" /> 互动游戏
                </TabsTrigger>
                <TabsTrigger value="features" className="data-[state=active]:bg-primary data-[state=active]:text-white">
                  <Sparkles className="w-4 h-4 mr-2" /> 专属功能
                </TabsTrigger>
              </TabsList>
              
              {/* 游戏选项卡内容 */}
              <TabsContent value="games" className="space-y-4 animate-fade-in">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* 爱心匹配游戏 */}
                  <GameCard 
                    title="💖 爱心匹配"
                    description="测试你们的默契，找出相同的爱心图案"
                    onClick={handleMemoryMatchStart}
                    icon={<HeartHandshake className="w-6 h-6" />}
                  />
                  
                  {/* 浪漫音乐盒 */}
                  <GameCard 
                    title="🎵 浪漫音乐盒"
                    description="聆听精选浪漫音乐，营造温馨氛围"
                    onClick={handleMusicPlayer}
                    icon={<Music className="w-6 h-6" />}
                  />
                  

                </div>
              </TabsContent>
              
              {/* 功能选项卡内容 */}
              <TabsContent value="features" className="space-y-4 animate-fade-in">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* 情感专家 */}
              <FeatureCard 
                title="💬 情感专家"
                description="专业解答你的情感困惑"
                onClick={() => setCurrentGame('relationship-expert')}
                icon={<MessageSquareHeart className="w-6 h-6" />}
              />

              {/* 星座分析 */}
              <FeatureCard 
                title="🔮 星座分析"
                description="探索星座配对和性格分析"
                onClick={() => setCurrentGame('zodiac')}
                icon={<Zodiac className="w-6 h-6" />}
              />
                </div>
              </TabsContent>
            </Tabs>
            
            {/* 当前游戏/功能内容 */}
            <div className="mt-6 p-4 border rounded-lg bg-muted/30 animate-fade-in">
              {currentGame === 'memory' && gameProgress.memory && (
                <div className="text-center space-y-6">
                  <h3 className="text-xl font-bold">爱心匹配游戏</h3>
                  <p className="text-muted-foreground">点击卡片找出匹配的爱心图案</p>
                  

                  <div className="flex justify-center items-center space-x-2 mb-4">
                    <span className="text-sm font-medium">已匹配: {gameProgress.memory.matchedPairs}/{gameProgress.memory.totalPairs}</span>
                    {gameProgress.memory.gameTime > 0 && (
                      <span className="text-sm text-muted-foreground">| 用时: {(gameProgress.memory.gameTime / 1000).toFixed(1)}秒</span>
                    )}
                  </div>
                  

                  <div className="grid grid-cols-3 gap-4 max-w-xs mx-auto">
                    {gameProgress.memory.cards.map((card) => (
                      <div 
                        key={card.id} 
                        className={`aspect-square rounded-lg cursor-pointer flex items-center justify-center transition-all duration-300 ${
                          card.matched 
                            ? 'bg-green-100 text-green-500 scale-95' 
                            : card.flipped 
                              ? 'bg-white shadow-lg scale-105' 
                              : 'bg-gradient-to-br from-primary/20 to-accent/20 hover:scale-105'
                        }`}
                        onClick={() => handleCardClick(card.id)}
                        style={{ 
                          pointerEvents: gameProgress.memory.canClick || card.flipped || card.matched ? 'auto' : 'none',
                          opacity: gameProgress.memory.canClick || card.flipped || card.matched ? 1 : 0.7
                        }}
                      >
                        {card.flipped || card.matched ? (
                          <span className="text-3xl">{card.type}</span>
                        ) : (
                          <Heart className="w-10 h-10 text-primary opacity-70" />
                        )}
                      </div>
                    ))}
                  </div>
                  

                  {gameProgress.memory.isCompleted ? (
                    <div className="space-y-4 mt-6">
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-700">
                        <h4 className="font-bold text-lg">恭喜！你完成了爱心匹配游戏！</h4>
                        <p>用时: {(gameProgress.memory.gameTime / 1000).toFixed(1)}秒</p>
                      </div>
                      <Button 
                        className="bg-primary hover:bg-primary/90"
                        onClick={handleRestartGame}
                      >
                        再玩一次
                      </Button>
                    </div>
                  ) : (
                    <Button 
                      variant="secondary"
                      className="mt-4"
                      onClick={handleRestartGame}
                    >
                      重新开始
                    </Button>
                  )}
                </div>
              )}
              
              {/* 爱情连连看功能已移除 */}
              
              {currentGame === 'music' && (
                <div className="text-center space-y-4">
                  <h3 className="text-xl font-bold">浪漫音乐盒</h3>
                  <div className="text-6xl mb-4 animate-bounce">🎵</div>
                  <p className="text-muted-foreground mb-2">{gameProgress.isPlayingMusic ? '正在播放:' : '点击播放按钮开始音乐'}</p>
                  <p className="text-lg font-medium text-primary mb-4">{songList[currentSongIndex]?.name || '未知歌曲'}</p>
                  
                  {/* 音频元素 - 隐藏但存在 */}
                  <audio
                    ref={audioRef}
                    autoPlay={gameProgress.isPlayingMusic}
                    onPlay={() => setGameProgress(prev => ({ ...prev, isPlayingMusic: true }))}
                    onPause={() => setGameProgress(prev => ({ ...prev, isPlayingMusic: false }))}
                    onEnded={() => {
                      // 歌曲结束时自动切换到下一首
                      handleNextSong();
                    }}
                    onError={handleAudioError}
                    onCanPlay={() => {
                      // 当音频可以播放时，如果应该播放则开始播放
                      if (gameProgress.isPlayingMusic && audioRef.current) {
                        audioRef.current.play().catch(error => {
                          console.error('播放失败:', error);
                          handleAudioError();
                        });
                      }
                    }}
                  />
                  
                  <div className="flex justify-center space-x-4 mt-4">
                    <Button variant="secondary" size="icon" className="hover:bg-primary/10 transition-colors" onClick={() => {
                      // 上一首功能
                      handlePrevSong();
                      triggerHeartAnimation();
                    }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="animate-pulse-hover">
                        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                        <path d="M19 9v6h-8"></path>
                      </svg>
                    </Button>
                    <Button className="bg-primary hover:bg-primary/90" onClick={handlePlayPause}>
                      {gameProgress.isPlayingMusic ? '暂停' : '播放'}
                    </Button>
                    <Button variant="secondary" size="icon" className="hover:bg-primary/10 transition-colors" onClick={() => {
                      // 下一首功能
                      handleNextSong();
                      triggerHeartAnimation();
                    }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="animate-pulse-hover">
                        <polygon points="13 5 18 9 22 9 22 15 18 15 13 19 13 5"></polygon>
                        <path d="M5 9v6h8"></path>
                      </svg>
                    </Button>
                  </div>
                </div>
              )}
              
              {currentGame === 'message' && (
                <div className="text-center space-y-4">
                  <h3 className="text-xl font-bold">浪漫告白生成器</h3>
                  <div className="p-6 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg border border-primary/30">
                    <p className="text-lg italic mb-4">"{generateRandomLoveMessage()}"</p>
                    <Button 
                      className="bg-gradient-to-r from-primary to-accent"
                      onClick={handleLoveMessageGenerator}
                    >
                      生成新的告白词
                    </Button>
                  </div>
                </div>
              )}
              
              {currentGame === 'love-test' && (
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-center">爱情测试</h3>
                  <p className="text-muted-foreground text-center">回答以下问题，测试你们的默契度</p>
                  
                  {loveTestQuestions.slice(0, 3).map((item, index) => (
                    <div key={index} className="p-4 border rounded-lg hover:border-primary/50 transition-colors">
                      <p className="font-medium mb-2">{index + 1}. {item.question}</p>
                      <div className="grid grid-cols-2 gap-2">
                        {item.options.map((option, optIndex) => (
                          <Button 
                            key={optIndex} 
                            variant={gameProgress.selectedAnswers?.[index] === optIndex ? "default" : "secondary"}
                            className={`justify-start ${gameProgress.selectedAnswers?.[index] === optIndex ? 'bg-primary text-white' : ''}`}
                            onClick={() => {
                              // 保存用户选择的答案
                              setGameProgress(prev => ({
                                ...prev,
                                selectedAnswers: {
                                  ...prev.selectedAnswers,
                                  [index]: optIndex
                                }
                              }));
                              // 触发选择动画
                              triggerHeartAnimation();
                            }}
                          >
                            {option}
                          </Button>
                        ))}
                      </div>
                    </div>
                  ))}
                  
                  <Button 
                    className="w-full bg-primary hover:bg-primary/90"
                    onClick={() => {
                      // 检查是否回答了所有问题
                      const hasAnsweredAll = loveTestQuestions.slice(0, 3).every((_, i) => gameProgress.selectedAnswers?.hasOwnProperty(i));
                        
                      if (hasAnsweredAll) {
                        handleGameComplete('love-test');
                        // 显示测试结果
                        setTimeout(() => {
                          const testResult = Math.floor(Math.random() * 30) + 70; // 70-100分之间
                          alert(`你们的爱情指数是 ${testResult} 分！💕\n真是令人羡慕的一对！`);
                        }, 500);
                      } else {
                        alert('请回答所有问题再完成测试哦！');
                      }
                    }}
                  >
                    完成测试
                  </Button>
                </div>
              )}

              {currentGame === 'zodiac' && (
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-center">星座分析</h3>
                  <p className="text-muted-foreground text-center">探索你的星座特质和配对指数</p>
                  
                  <div className="p-6 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg border border-primary/30 space-y-4">
                    {gameProgress.zodiacResult ? (
                      <div className="space-y-4">
                        <div className="p-4 bg-white/50 rounded-lg text-center">
                          <h4 className="font-bold text-lg mb-2">星座配对结果</h4>
                          <div className="flex justify-center items-center space-x-4 mb-3">
                            <div className="text-center">
                              <p className="text-primary font-bold text-xl">{gameProgress.yourSign}</p>
                              <p className="text-sm text-muted-foreground">{zodiacSigns.find(s => s.name === gameProgress.yourSign)?.symbol}</p>
                            </div>
                            <span className="text-2xl">❤️</span>
                            <div className="text-center">
                              <p className="text-primary font-bold text-xl">{gameProgress.partnerSign}</p>
                              <p className="text-sm text-muted-foreground">{zodiacSigns.find(s => s.name === gameProgress.partnerSign)?.symbol}</p>
                            </div>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
                            <div 
                              className="bg-gradient-to-r from-primary to-accent h-4 rounded-full" 
                              style={{ width: `${gameProgress.compatibilityScore}%` }}
                            ></div>
                          </div>
                          <p className="font-bold text-lg text-primary">匹配度: {gameProgress.compatibilityScore}%</p>
                          <p className="mt-4 text-left">
                            <span className="font-bold">{gameProgress.yourSign}:</span> {getZodiacDescription(gameProgress.yourSign)}
                          </p>
                          <p className="mt-2 text-left">
                            <span className="font-bold">{gameProgress.partnerSign}:</span> {getZodiacDescription(gameProgress.partnerSign)}
                          </p>
                          <p className="mt-4 p-3 bg-primary/10 rounded-lg text-center italic">
                            {gameProgress.compatibilityAdvice}
                          </p>
                        </div>
                        <Button 
                          className="w-full bg-gradient-to-r from-primary to-accent"
                          onClick={() => {
                            setGameProgress(prev => ({
                              ...prev,
                              zodiacResult: null
                            }));
                          }}
                        >
                          重新分析
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        <div className="space-y-4">
                          <label className="block text-sm font-medium text-gray-700">你的星座</label>
                          <div className="grid grid-cols-3 gap-2">
                            {zodiacSigns.map((sign, index) => (
                              <Button 
                                key={index} 
                                variant={gameProgress.yourSign === sign.name ? "default" : "secondary"}
                                className={`justify-center flex-col py-3 ${gameProgress.yourSign === sign.name ? 'bg-primary text-white' : ''}`}
                                onClick={() => {
                                  setGameProgress(prev => ({
                                    ...prev,
                                    yourSign: sign.name
                                  }));
                                }}
                              >
                                <span className="text-xl mb-1">{sign.symbol}</span>
                                <span className="text-sm">{sign.name}</span>
                              </Button>
                            ))}
                          </div>
                        </div>
                        
                        <div className="space-y-4">
                          <label className="block text-sm font-medium text-gray-700">伴侣的星座</label>
                          <div className="grid grid-cols-3 gap-2">
                            {zodiacSigns.map((sign, index) => (
                              <Button 
                                key={index} 
                                variant={gameProgress.partnerSign === sign.name ? "default" : "secondary"}
                                className={`justify-center flex-col py-3 ${gameProgress.partnerSign === sign.name ? 'bg-primary text-white' : ''}`}
                                onClick={() => {
                                  setGameProgress(prev => ({
                                    ...prev,
                                    partnerSign: sign.name
                                  }));
                                }}
                              >
                                <span className="text-xl mb-1">{sign.symbol}</span>
                                <span className="text-sm">{sign.name}</span>
                              </Button>
                            ))}
                          </div>
                        </div>
                        
                        <Button 
                          className="w-full bg-gradient-to-r from-primary to-accent"
                          onClick={() => {
                            if (!gameProgress.yourSign || !gameProgress.partnerSign) {
                              alert('请选择你和伴侣的星座');
                              return;
                            }
                              
                            const compatibilityScore = calculateCompatibility(gameProgress.yourSign, gameProgress.partnerSign);
                            let advice = '';
                            
                            if (compatibilityScore >= 80) {
                              advice = '你们是天生一对！彼此理解，相互支持，这段关系充满活力和激情。';
                            } else if (compatibilityScore >= 60) {
                              advice = '你们有很好的匹配度！虽然有时会有小摩擦，但通过沟通和理解，你们的关系会更加稳固。';
                            } else {
                              advice = '你们需要更多的努力和理解。尝试欣赏彼此的不同，学会妥协和包容，你们的关系会更加美好。';
                            }
                              
                            setGameProgress(prev => ({
                              ...prev,
                              zodiacResult: true,
                              compatibilityScore,
                              compatibilityAdvice: advice
                            }));
                              
                            // 触发爱心动画
                            triggerHeartAnimation();
                          }}
                        >
                          分析配对
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {currentGame === 'relationship-expert' && (
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-center">情感专家</h3>
                  <p className="text-muted-foreground text-center">有什么情感问题，我来为你解答</p>
                  
                  <div className="p-6 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg border border-primary/30 space-y-4">
                    {gameProgress.expertResponse ? (
                      <div className="space-y-4">
                        <div className="p-4 bg-white/50 rounded-lg">
                          <p className="font-medium text-primary mb-2">你的问题:</p>
                          <p>{gameProgress.userQuestion || '你还没有提问哦～'}</p>
                        </div>
                        <div className="p-4 bg-white/50 rounded-lg">
                          <p className="font-medium text-accent mb-2">情感专家回答:</p>
                          <p>{gameProgress.expertResponse}</p>
                        </div>
                        <Button 
                          className="w-full bg-gradient-to-r from-primary to-accent"
                          onClick={() => {
                            setGameProgress(prev => ({
                              ...prev,
                              expertResponse: '',
                              userQuestion: ''
                            }));
                          }}
                        >
                          提出新问题
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <textarea
                          className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                          placeholder="请输入你的情感问题..."
                          rows={4}
                          value={gameProgress.userQuestion || ''}
                          onChange={(e) => {
                            setGameProgress(prev => ({
                              ...prev,
                              userQuestion: e.target.value
                            }));
                          }}
                        />
                        <Button 
                          className="w-full bg-gradient-to-r from-primary to-accent"
                          onClick={() => {
                            if (!gameProgress.userQuestion?.trim()) {
                              alert('请输入你的问题哦～');
                              return;
                            }
                             
                            // 模拟AI回答
                            setGameProgress(prev => ({
                              ...prev,
                              isLoading: true
                            }));
                             
                            setTimeout(() => {
                              // 生成模拟回答
                              const responses = [
                                "爱情中最重要的是相互理解和包容。当你们产生分歧时，试着站在对方的角度思考问题，多沟通，少指责，这样感情才能长久。",
                                "维持一段感情需要双方共同努力。记得经常表达爱意，制造小惊喜，保持生活的仪式感，这些都能让感情保持新鲜。",
                                "信任是感情的基石。如果你们之间出现了信任问题，建议坦诚地坐下来沟通，分享彼此的感受和担忧，一起寻找解决办法。",
                                "在感情中，学会接受对方的不完美很重要。没有人是十全十美的，试着欣赏对方的优点，包容对方的缺点，这样关系才能更加和谐。",
                                "沟通是解决感情问题的关键。当你们遇到矛盾时，不要选择沉默或冷战，而是勇敢地表达自己的想法和感受，同时也要倾听对方的意见。"
                              ];
                               
                              const randomIndex = Math.floor(Math.random() * responses.length);
                              setGameProgress(prev => ({
                                ...prev,
                                expertResponse: responses[randomIndex],
                                isLoading: false
                              }));
                               
                              // 触发爱心动画
                              triggerHeartAnimation();
                            }, 1500);
                          }}
                          disabled={gameProgress.isLoading}
                        >
                          {gameProgress.isLoading ? '正在思考中...' : '获取专家回答'}
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </CardContent>
          
          <CardFooter className="justify-center border-t pt-4">
            <p className="text-sm text-muted-foreground text-center">
              感谢您使用VIP专属功能 💖
            </p>
          </CardFooter>
      </Card>

      {/* 开发中提示弹窗 */}
      <AlertDialog open={isDevAlertOpen} onOpenChange={setIsDevAlertOpen}>
        <AlertDialogContent className="bg-white rounded-lg shadow-xl border-2 border-primary/30">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-xl font-bold text-primary flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              功能开发中
            </AlertDialogTitle>
            <AlertDialogDescription className="text-gray-600 mt-2">
              浪漫音乐盒功能正在努力开发中，敬请期待！
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-md transition-colors">
              确定
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  </div>
);
};

// 游戏卡片组件
interface GameCardProps {
  title: string;
  description: string;
  onClick: () => void;
  icon: React.ReactNode;
}

const GameCard = ({ title, description, onClick, icon }: GameCardProps) => {
  const handleClick = (e: React.MouseEvent) => {
    // 阻止事件冒泡，避免触发全局弹窗
    e.stopPropagation();
    
    // 执行原有逻辑
    onClick();
  };
  
  return (
    <Card 
      className="cursor-pointer hover:shadow-lg hover:border-primary/50 transition-all group"
      onClick={handleClick}
    >
      <CardHeader className="pb-2">
        <div className="flex items-center space-x-2">
          <div className="text-primary group-hover:scale-110 transition-transform">
            {icon}
          </div>
          <CardTitle className="text-lg">{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
};

// 星座分析功能相关数据
const zodiacSigns = [
  { name: '白羊座', date: '3.21-4.19', symbol: '♈' },
  { name: '金牛座', date: '4.20-5.20', symbol: '♉' },
  { name: '双子座', date: '5.21-6.21', symbol: '♊' },
  { name: '巨蟹座', date: '6.22-7.22', symbol: '♋' },
  { name: '狮子座', date: '7.23-8.22', symbol: '♌' },
  { name: '处女座', date: '8.23-9.22', symbol: '♍' },
  { name: '天秤座', date: '9.23-10.23', symbol: '♎' },
  { name: '天蝎座', date: '10.24-11.22', symbol: '♏' },
  { name: '射手座', date: '11.23-12.21', symbol: '♐' },
  { name: '摩羯座', date: '12.22-1.19', symbol: '♑' },
  { name: '水瓶座', date: '1.20-2.18', symbol: '♒' },
  { name: '双鱼座', date: '2.19-3.20', symbol: '♓' },
];

// 计算星座匹配度
const calculateCompatibility = (sign1: string, sign2: string): number => {
  // 简化的匹配度计算逻辑，实际应用中可以更复杂
  const compatibilityMap: Record<string, Record<string, number>> = {
    '白羊座': { '狮子座': 90, '射手座': 85, '金牛座': 60, '巨蟹座': 50 },
    '金牛座': { '处女座': 90, '摩羯座': 85, '白羊座': 60, '双子座': 50 },
    '双子座': { '天秤座': 90, '水瓶座': 85, '金牛座': 60, '巨蟹座': 50 },
    '巨蟹座': { '天蝎座': 90, '双鱼座': 85, '双子座': 60, '狮子座': 50 },
    '狮子座': { '白羊座': 90, '射手座': 85, '巨蟹座': 60, '处女座': 50 },
    '处女座': { '金牛座': 90, '摩羯座': 85, '狮子座': 60, '天秤座': 50 },
    '天秤座': { '双子座': 90, '水瓶座': 85, '处女座': 60, '天蝎座': 50 },
    '天蝎座': { '巨蟹座': 90, '双鱼座': 85, '天秤座': 60, '射手座': 50 },
    '射手座': { '白羊座': 90, '狮子座': 85, '天蝎座': 60, '摩羯座': 50 },
    '摩羯座': { '金牛座': 90, '处女座': 85, '射手座': 60, '水瓶座': 90 },
    '水瓶座': { '双子座': 90, '天秤座': 85, '摩羯座': 90, '双鱼座': 50 },
    '双鱼座': { '巨蟹座': 90, '天蝎座': 85, '水瓶座': 60, '白羊座': 50 },
  };

  // 如果找不到精确匹配，返回一个随机值
  return compatibilityMap[sign1]?.[sign2] || Math.floor(Math.random() * 40) + 60;
};

// 星座分析描述
const getZodiacDescription = (sign: string): string => {
  const descriptions: Record<string, string> = {
    '白羊座': '热情冲动、爱冒险、慷慨、天不怕地不怕，但性格有点急躁，容易得罪人。',
    '金牛座': '稳定、务实、踏实，喜欢物质享受，但有时显得固执己见，缺乏灵活性。',
    '双子座': '聪明、机智、适应力强，善于沟通，但有时显得浮躁，不够专注。',
    '巨蟹座': '温柔、体贴、有爱心，重视家庭，但有时情绪波动较大，容易多愁善感。',
    '狮子座': '自信、大方、热情，喜欢成为焦点，但有时显得傲慢，听不进别人意见。',
    '处女座': '细心、谨慎、追求完美，做事认真，但有时显得挑剔，过于吹毛求疵。',
    '天秤座': '优雅、公正、善于协调，追求和谐，但有时显得优柔寡断，缺乏主见。',
    '天蝎座': '神秘、敏锐、占有欲强，意志力坚定，但有时显得冷酷，报复心强。',
    '射手座': '乐观、开朗、喜欢自由，热爱冒险，但有时显得粗心，缺乏责任感。',
    '摩羯座': '踏实、认真、有责任感，目标明确，但有时显得严肃，缺乏幽默感。',
    '水瓶座': '创新、独立、理性，追求独特，但有时显得冷漠，不近人情。',
    '双鱼座': '浪漫、感性、富有同情心，想象力丰富，但有时显得脆弱，容易逃避现实。',
  };

  return descriptions[sign] || '这个星座充满神秘感，等待你去探索...';
};

// 功能卡片组件
interface FeatureCardProps {
  title: string;
  description: string;
  onClick: () => void;
  icon: React.ReactNode;
}

const FeatureCard = ({ title, description, onClick, icon }: FeatureCardProps) => {
  const handleClick = (e: React.MouseEvent) => {
    // 阻止事件冒泡，避免触发全局弹窗
    e.stopPropagation();
    
    // 执行原有逻辑
    onClick();
  };
  
  return (
    <Card 
      className="cursor-pointer hover:shadow-lg hover:border-primary/50 transition-all group"
      onClick={handleClick}
    >
      <CardHeader className="pb-2">
        <div className="flex items-center space-x-2">
          <div className="text-accent group-hover:scale-110 transition-transform">
            {icon}
          </div>
          <CardTitle className="text-lg">{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
};

// 星座图标组件
const Zodiac = (props: any) => {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24" height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      <path d="M12 8v4l2 2" />
    </svg>
  );
};

// 导入缺失的图标组件
const Gamepad = (props: any) => {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24" height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="16" height="12" x="4" y="6" rx="2" ry="2" />
      <path d="M7 11v2" />
      <path d="M17 11v2" />
      <circle cx="8" cy="16" r="1" />
      <circle cx="16" cy="16" r="1" />
    </svg>
  );
};

const Book = (props: any) => {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24" height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
    </svg>
  );
};

const CalendarDays = (props: any) => {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24" height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
      <line x1="16" x2="16" y1="2" y2="6" />
      <line x1="8" x2="8" y1="2" y2="6" />
      <line x1="3" x2="21" y1="10" y2="10" />
      <path d="M8 14h.01" />
      <path d="M12 14h.01" />
      <path d="M16 14h.01" />
      <path d="M8 18h.01" />
      <path d="M12 18h.01" />
      <path d="M16 18h.01" />
    </svg>
  );
};

const Lightbulb = (props: any) => {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24" height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
      <path d="M9 18h6" />
      <path d="M10 22h4" />
    </svg>
  );
};

const Heart = (props: any) => {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24" height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
};

const SkipBack = (props: any) => {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24" height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 5H4" />
      <polyline points="12 15 4 8 12 1" />
    </svg>
  );
};

const SkipForward = (props: any) => {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24" height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 5h16" />
      <polyline points="8 1 16 8 8 15" />
    </svg>
  );
};

export default VipExclusiveFeatures;