import { useState, useEffect } from 'react';

interface LoveQuotePopoverProps {
  isVisible: boolean;
  quote: string;
  position: { x: number; y: number };
  onClose: () => void;
}

/**
 * 点击页面时显示随机情话的弹窗组件
 * 包含渐隐渐显动画效果，显示两秒后自动消失
 */
const LoveQuotePopover = ({ isVisible, quote, position, onClose }: LoveQuotePopoverProps) => {
  // 控制动画状态
  const [isAnimating, setIsAnimating] = useState(false);

  // 处理弹窗显示和消失的动画逻辑
  useEffect(() => {
    if (isVisible) {
      // 显示动画
      setIsAnimating(true);
      
      // 两秒后自动消失
      const timer = setTimeout(() => {
        setIsAnimating(false);
        // 等待动画完成后关闭弹窗
        setTimeout(() => {
          onClose();
        }, 300);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  // 当弹窗不可见时不渲染
  if (!isVisible && !isAnimating) return null;

  return (
    <div
      className={`fixed z-50 pointer-events-none transition-opacity duration-300 ${isAnimating ? 'opacity-100' : 'opacity-0'}`}
      style={{
        top: `${position.y - 100}px`,
        left: `${position.x}px`,
        transform: isAnimating ? 'translate(-50%, 0) scale(1)' : 'translate(-50%, 20px) scale(0.9)',
        transition: 'opacity 300ms, transform 300ms',
      }}
      data-testid="love-quote-popover"
    >
      <div className="bg-card p-4 rounded-lg shadow-lg glass-effect max-w-xs">
        <p 
          className="text-sm md:text-base text-center font-romantic"
          data-testid="quote-text"
        >
          {quote}
        </p>
        {/* 装饰性爱心 */}
        <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 animate-bounce">
          <span className="text-accent">💕</span>
        </div>
      </div>
    </div>
  );
};

export default LoveQuotePopover;