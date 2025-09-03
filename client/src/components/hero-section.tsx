const HeroSection = ({ onShowSurprise, girlfriendName }: { onShowSurprise: () => void; girlfriendName: string }) => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative" data-testid="hero-section">
      {/* Romantic couple silhouette background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20" 
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')" }}
        data-testid="hero-background"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/30 to-accent/20" />
      
      <div className="relative z-10 text-center px-6">
        <div className="animate-fade-in-up">
          <h1 className="text-6xl md:text-8xl font-romantic font-bold gradient-text mb-6" data-testid="hero-title">
            {girlfriendName ? `永远爱${girlfriendName}` : '永远爱你'}
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 font-light" data-testid="hero-subtitle">
            {girlfriendName ? `记录我和${girlfriendName}美好的每一个瞬间` : '记录我们美好的每一个瞬间'}，见证爱情的永恒
          </p>
          <button 
            onClick={onShowSurprise}
            className="bg-gradient-to-r from-primary to-accent text-primary-foreground px-8 py-4 rounded-full text-lg font-medium hover:shadow-lg transform hover:scale-105 transition-all duration-300 animate-heart-beat"
            data-testid="hero-cta-button"
          >
            <i className="fas fa-heart mr-2"></i>
            开启爱的旅程
          </button>
        </div>
      </div>

      {/* Sparkle Effects */}
      <div className="absolute top-1/4 left-1/4 text-accent text-2xl animate-sparkle" data-testid="sparkle-1">✨</div>
      <div className="absolute top-1/3 right-1/4 text-accent text-xl animate-sparkle" style={{ animationDelay: '0.5s' }} data-testid="sparkle-2">✨</div>
      <div className="absolute bottom-1/4 left-1/3 text-accent text-lg animate-sparkle" style={{ animationDelay: '1s' }} data-testid="sparkle-3">✨</div>
    </section>
  );
};

export default HeroSection;
