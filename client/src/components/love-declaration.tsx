import HeartGame from './heart-game';

const LoveDeclaration = () => {
  return (
    <section id="declaration" className="py-20 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10" data-testid="love-declaration">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-romantic font-bold text-center gradient-text mb-16" data-testid="declaration-title">
          爱的宣言
        </h2>
        
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8" data-testid="declaration-cards">
          <div className="bg-card p-8 rounded-xl shadow-lg glass-effect text-center" data-testid="declaration-card-1">
            <div className="text-6xl mb-4">💖</div>
            <h3 className="text-2xl font-romantic font-semibold gradient-text mb-4">致我的爱人</h3>
            <p className="text-muted-foreground leading-relaxed">
              你是我生命中最美的风景，是我心中永远的诗。每一个日出日落，都因为有你而变得温暖。
              愿我们的爱情如星辰般永恒，如海洋般深沉，如春花般美丽。
            </p>
          </div>
          
          <div className="bg-card p-8 rounded-xl shadow-lg glass-effect text-center" data-testid="declaration-card-2">
            <div className="text-6xl mb-4">🌹</div>
            <h3 className="text-2xl font-romantic font-semibold gradient-text mb-4">永恒的承诺</h3>
            <p className="text-muted-foreground leading-relaxed">
              无论时光如何流转，无论世界如何变迁，我对你的爱永远不会改变。
              让我们携手走过人生的每一个春夏秋冬，共同创造更多美好的回忆。
            </p>
          </div>
        </div>

        <HeartGame />
      </div>
    </section>
  );
};

export default LoveDeclaration;
