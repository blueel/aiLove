import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

/**
 * 爱情问答互动小游戏组件
 * 用户需要回答关于爱情的小问题，增加互动体验
 */
const LoveQuizGame = () => {
  // 游戏状态
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswerCorrect, setIsAnswerCorrect] = useState<boolean | null>(null);

  // 爱情问答题目
  const quizQuestions = [
    {
      question: "爱情中最重要的是什么？",
      options: [
        "互相理解和尊重",
        "物质基础",
        "外表吸引力",
        "相同的兴趣爱好"
      ],
      correctAnswer: 0
    },
    {
      question: "当你想念一个人时，最想做什么？",
      options: [
        "立刻联系对方",
        "默默想念不打扰",
        "做其他事情分散注意力",
        "写日记记录心情"
      ],
      correctAnswer: 0
    },
    {
      question: "浪漫的约会最重要的是什么？",
      options: [
        "两个人在一起的感觉",
        "昂贵的餐厅",
        "精心安排的活动",
        "礼物的价值"
      ],
      correctAnswer: 0
    },
    {
      question: "爱情里的小惊喜应该是什么样的？",
      options: [
        "用心且符合对方喜好的",
        "越贵越好的",
        "华丽夸张的",
        "跟随潮流的"
      ],
      correctAnswer: 0
    },
    {
      question: "如何维持长久的爱情？",
      options: [
        "不断沟通和互相包容",
        "保持神秘感",
        "尽量满足对方所有要求",
        "避免争吵和矛盾"
      ],
      correctAnswer: 0
    }
  ];

  // 处理答案选择
  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
    
    // 检查答案是否正确
    const isCorrect = answerIndex === quizQuestions[currentQuestion].correctAnswer;
    setIsAnswerCorrect(isCorrect);
    
    // 如果答案正确，增加分数
    if (isCorrect) {
      setScore(prevScore => prevScore + 1);
      
      // 触发爱心爆炸效果
      if ((window as any).createHeartBurst) {
        (window as any).createHeartBurst(3);
      }
    }
  };

  // 处理下一题
  const handleNextQuestion = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedAnswer(null);
      setIsAnswerCorrect(null);
    } else {
      // 游戏结束，显示结果
      showFinalResult();
    }
  };

  // 显示最终结果
  const showFinalResult = () => {
    setShowResult(true);
    
    // 触发爱心雨效果
    if ((window as any).createHeartRain) {
      (window as any).createHeartRain();
    }
  };

  // 重新开始游戏
  const restartGame = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setIsAnswerCorrect(null);
    setShowResult(false);
  };

  // 根据分数生成结果消息
  const getResultMessage = () => {
    const percentage = (score / quizQuestions.length) * 100;
    
    if (percentage === 100) {
      return "完美！你真是爱情专家！💯💖";
    } else if (percentage >= 80) {
      return "太棒了！你对爱情的理解很深刻！👍💕";
    } else if (percentage >= 60) {
      return "不错！继续保持对爱情的感悟！😊💝";
    } else {
      return "加油！爱情需要更多的理解和体验！💪💓";
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-16 mb-16" data-testid="love-quiz-game">
      <h3 className="text-3xl font-romantic font-bold gradient-text mb-8 text-center" data-testid="quiz-title">
        💘 默契问答 💘
      </h3>
      
      {!showResult ? (
        // 游戏进行中
        <Card className="p-6 rounded-xl shadow-lg glass-effect" data-testid="quiz-card">
          {/* 题目进度 */}
          <div className="mb-4 text-sm text-muted-foreground" data-testid="question-progress">
            问题 {currentQuestion + 1}/{quizQuestions.length}
          </div>
          
          {/* 题目内容 */}
          <h4 className="text-xl font-romantic font-medium mb-6" data-testid="question-text">
            {quizQuestions[currentQuestion].question}
          </h4>
          
          {/* 答案选项 */}
          <div className="space-y-3 mb-8" data-testid="answer-options">
            {quizQuestions[currentQuestion].options.map((option, index) => (
              <Button
                key={index}
                variant="ghost"
                onClick={(e) => {
                  // 确保事件冒泡到文档级别，以便触发全局的情话弹窗
                  // 这里不使用 e.stopPropagation()
                  if (!selectedAnswer) {
                    handleAnswerSelect(index);
                  }
                }}
                className={`
                  justify-start w-full text-left py-4 border rounded-lg transition-all duration-300
                  ${selectedAnswer === null 
                    ? 'hover:bg-primary/10 hover:border-primary/30'
                    : selectedAnswer === index 
                      ? isAnswerCorrect 
                        ? 'bg-green-100 border-green-300 text-green-800' 
                        : 'bg-red-100 border-red-300 text-red-800'
                      : index === quizQuestions[currentQuestion].correctAnswer && selectedAnswer !== null
                        ? 'bg-green-100 border-green-300 text-green-800'
                        : 'opacity-70 cursor-not-allowed'}
                `}
                disabled={selectedAnswer !== null}
                data-testid={`answer-${index}`}
              >
                {selectedAnswer !== null && index === quizQuestions[currentQuestion].correctAnswer ? (
                  <>✅ {option}</>
                ) : selectedAnswer === index && !isAnswerCorrect ? (
                  <>❌ {option}</>
                ) : (
                  option
                )}
              </Button>
            ))}
          </div>
          
          {/* 下一步按钮 */}
          {selectedAnswer !== null && (
            <Button
              onClick={handleNextQuestion}
              className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground px-6 py-3 rounded-lg text-lg font-medium hover:shadow-lg transform hover:scale-105 transition-all duration-300"
              data-testid="next-button"
            >
              {currentQuestion < quizQuestions.length - 1 ? '下一题 ➡️' : '查看结果 🏆'}
            </Button>
          )}
        </Card>
      ) : (
        // 显示结果
        <div className="bg-card p-8 rounded-xl shadow-xl glass-effect text-center" data-testid="quiz-result">
          <div className="text-5xl mb-6 animate-bounce">🏆</div>
          <h4 className="text-2xl font-romantic font-bold gradient-text mb-4" data-testid="result-title">
            爱情测试结果
          </h4>
          <p className="text-xl mb-6" data-testid="result-message">
            {getResultMessage()}
          </p>
          <div className="mb-8">
            <span className="text-4xl font-bold text-primary" data-testid="score">
              {score}
            </span>
            <span className="text-xl">/</span>
            <span className="text-xl text-muted-foreground">
              {quizQuestions.length}
            </span>
          </div>
          <Button
            onClick={restartGame}
            className="bg-gradient-to-r from-primary to-accent text-primary-foreground px-8 py-3 rounded-full text-lg font-medium hover:shadow-lg transform hover:scale-105 transition-all duration-300"
            data-testid="restart-button"
          >
            再玩一次 🎉
          </Button>
        </div>
      )}
    </div>
  );
};

export default LoveQuizGame;