const LoveTimeline = () => {
  const timelineItems = [
    {
      title: "初次相遇",
      date: "2025年4月28日",
      description: "在春暖花开的日子里，我们在咖啡馆偶然相遇，从此改变了彼此的命运。",
      position: "left",
      color: "primary"
    },
    {
      title: "第一次约会",
      date: "2025年5月5日", 
      description: "在樱花飞舞的公园里，我们手牵手漫步，分享彼此的梦想和心声。",
      position: "right",
      color: "secondary"
    },
    {
      title: "爱的告白",
      date: "2025年5月20日",
      description: "在星空下的海边，你说出了那句'我爱你'，让整个世界都变得美好。",
      position: "left", 
      color: "accent"
    }
  ];

  return (
    <section id="timeline" className="py-20 bg-muted/30" data-testid="love-timeline">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-romantic font-bold text-center gradient-text mb-16" data-testid="timeline-title">
          我们的爱情时光轴
        </h2>
        
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary via-secondary to-accent" data-testid="timeline-line" />
          
          {/* Timeline Items */}
          <div className="space-y-16" data-testid="timeline-items">
            {timelineItems.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                {item.position === "left" ? (
                  <>
                    <div className="w-5/12 text-right" data-testid={`timeline-item-${index}`}>
                      <div className="bg-card p-6 rounded-lg shadow-lg glass-effect">
                        <h3 className={`text-xl font-semibold text-${item.color} mb-2`}>{item.title}</h3>
                        <p className="text-muted-foreground mb-2">{item.date}</p>
                        <p className="text-sm">{item.description}</p>
                      </div>
                    </div>
                    <div className="w-2/12 flex justify-center">
                      <div className={`w-6 h-6 bg-${item.color} rounded-full border-4 border-background shadow-lg ${item.color === 'primary' || item.color === 'accent' ? 'animate-heart-beat' : ''}`} />
                    </div>
                    <div className="w-5/12"></div>
                  </>
                ) : (
                  <>
                    <div className="w-5/12"></div>
                    <div className="w-2/12 flex justify-center">
                      <div className={`w-6 h-6 bg-${item.color} rounded-full border-4 border-background shadow-lg`} />
                    </div>
                    <div className="w-5/12" data-testid={`timeline-item-${index}`}>
                      <div className="bg-card p-6 rounded-lg shadow-lg glass-effect">
                        <h3 className={`text-xl font-semibold text-${item.color} mb-2`}>{item.title}</h3>
                        <p className="text-muted-foreground mb-2">{item.date}</p>
                        <p className="text-sm">{item.description}</p>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LoveTimeline;
