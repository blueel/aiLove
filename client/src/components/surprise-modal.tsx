interface SurpriseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SurpriseModal = ({ isOpen, onClose }: SurpriseModalProps) => {
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleClose = () => {
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      onClick={handleBackdropClick}
      data-testid="surprise-modal"
    >
      <div className="bg-card p-8 rounded-xl shadow-xl max-w-md mx-4 text-center glass-effect" data-testid="surprise-modal-content">
        <div className="text-6xl mb-4 animate-heart-beat">💝</div>
        <h3 className="text-2xl font-romantic font-bold gradient-text mb-4" data-testid="surprise-title">
          惊喜彩蛋！
        </h3>
        <p className="text-muted-foreground mb-6" data-testid="surprise-message">
          恭喜你发现了隐藏的惊喜！这是我为你准备的特别礼物。
          愿这份爱意伴随你每一天，让我们的故事永远美好！
        </p>
        <button 
          onClick={handleClose}
          className="bg-gradient-to-r from-primary to-accent text-primary-foreground px-6 py-3 rounded-full font-medium hover:shadow-lg transform hover:scale-105 transition-all duration-300"
          data-testid="surprise-close-button"
        >
          收下这份爱 💖
        </button>
      </div>
    </div>
  );
};

export default SurpriseModal;
