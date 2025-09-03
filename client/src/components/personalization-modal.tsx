import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface PersonalizationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (name: string) => void;
  currentName: string;
}

const PersonalizationModal = ({ isOpen, onClose, onSave, currentName }: PersonalizationModalProps) => {
  const [name, setName] = useState(currentName);

  const handleSave = () => {
    if (name.trim()) {
      onSave(name.trim());
      onClose();
      
      // 触发爱心爆炸效果
      if ((window as any).createHeartBurst) {
        (window as any).createHeartBurst(8);
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md mx-auto glass-effect" data-testid="personalization-modal">
        <DialogHeader>
          <DialogTitle className="text-2xl font-romantic gradient-text text-center" data-testid="personalization-title">
            💝 让网站更个人化
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          <div className="text-center">
            <p className="text-muted-foreground" data-testid="personalization-description">
              告诉我她的名字，让这个网站变得更特别
            </p>
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground" data-testid="name-label">
              她的名字
            </label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="在这里输入她的名字..."
              className="text-center"
              data-testid="name-input"
            />
          </div>
          
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={onClose}
              className="flex-1"
              data-testid="personalization-cancel"
            >
              取消
            </Button>
            <Button
              onClick={handleSave}
              className="flex-1 bg-gradient-to-r from-primary to-accent hover:shadow-lg"
              data-testid="personalization-save"
            >
              💖 保存
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PersonalizationModal;