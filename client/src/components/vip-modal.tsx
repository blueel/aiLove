import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface VipModalProps {
  isOpen: boolean;
  onClose: () => void;
  onVipVerified: () => void;
}

/**
 * VIP验证弹窗组件
 * 用户输入VIP码后可以解锁更多互动功能和小游戏
 */
const VipModal = ({ isOpen, onClose, onVipVerified }: VipModalProps) => {
  const [vipCode, setVipCode] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState<'none' | 'success' | 'error'>('none');
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  // 正确的VIP码
  const correctVipCode = 'vip666';

  // 处理VIP码验证
  const handleVerifyVipCode = () => {
    setIsVerifying(true);
    setVerificationResult('none');

    // 添加延迟，模拟验证过程
    setTimeout(() => {
      if (vipCode.toLowerCase() === correctVipCode) {
        // 验证成功
        setVerificationResult('success');
        
        // 显示成功消息
        setShowSuccessMessage(true);
        
        // 触发爱心爆炸效果
        if ((window as any).createHeartBurst) {
          (window as any).createHeartBurst(15);
        }
        
        // 触发VIP验证成功回调
        setTimeout(() => {
          onVipVerified();
          setShowSuccessMessage(false);
          setVipCode('');
          onClose();
        }, 2000);
      } else {
        // 验证失败
        setVerificationResult('error');
      }
      setIsVerifying(false);
    }, 800);
  };

  // 处理键盘回车事件
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !isVerifying) {
      handleVerifyVipCode();
    }
  };

  // 处理关闭弹窗
  const handleClose = () => {
    setVipCode('');
    setVerificationResult('none');
    setShowSuccessMessage(false);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-md mx-auto glass-effect" data-testid="vip-modal">
        <DialogHeader>
          <DialogTitle className="text-2xl font-romantic gradient-text text-center" data-testid="vip-title">
            🔒 解锁VIP功能 🔒
          </DialogTitle>
        </DialogHeader>
        
        {showSuccessMessage ? (
          // 成功消息界面
          <div className="text-center py-4 animate-fade-in-up" data-testid="success-message">
            <div className="text-6xl mb-4 animate-bounce">🎉</div>
            <h3 className="text-xl font-bold text-green-600 mb-2">
              VIP验证成功！
            </h3>
            <p className="text-muted-foreground mb-4">
              恭喜您解锁了所有高级互动功能和小游戏！
            </p>
          </div>
        ) : (
          // 验证输入界面
          <div className="space-y-6">
            <div className="text-center" data-testid="vip-description">
              <p className="text-muted-foreground">
                输入VIP码，解锁更多浪漫互动功能和独家小游戏
              </p>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground" data-testid="vip-code-label">
                VIP码
              </label>
              <Input
                value={vipCode}
                onChange={(e) => setVipCode(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="请输入VIP码..."
                className={`text-center ${verificationResult === 'error' ? 'border-red-500' : ''}`}
                data-testid="vip-code-input"
                disabled={isVerifying}
                type="password"
                maxLength={10}
              />
              
              {/* 验证结果提示 */}
              {verificationResult === 'error' && (
                <p className="text-sm text-red-500 text-center animate-fade-in" data-testid="error-message">
                  ❌ VIP码错误，请重新输入
                </p>
              )}
              
              {/* 验证中状态 */}
              {isVerifying && (
                <div className="text-center py-2 animate-pulse" data-testid="verifying-state">
                  <div className="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-primary mr-2"></div>
                  <span className="text-sm text-muted-foreground">正在验证...</span>
                </div>
              )}
            </div>
            
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={handleClose}
                className="flex-1"
                disabled={isVerifying}
                data-testid="vip-cancel"
              >
                取消
              </Button>
              <Button
                onClick={handleVerifyVipCode}
                className="flex-1 bg-gradient-to-r from-primary to-accent hover:shadow-lg"
                disabled={isVerifying || !vipCode.trim()}
                data-testid="vip-verify"
              >
                {isVerifying ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    验证中...
                  </>
                ) : (
                  <>💎 立即验证</>
                )}
              </Button>
            </div>
            
            {/* 装饰性提示 */}
            <div className="text-center text-xs text-muted-foreground italic" data-testid="hint">
              💡 提示：输入正确的VIP码可以解锁全部功能
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default VipModal;