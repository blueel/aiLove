const PhotoGallery = () => {
  const handlePhotoClick = () => {
    // 触发爱心雨效果
    if ((window as any).createHeartRain) {
      (window as any).createHeartRain();
    }
  };

  const photos = [
    {
      src: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Beautiful pink roses bouquet",
      title: "第一束玫瑰"
    },
    {
      src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Romantic sunset landscape over mountains", 
      title: "日落山顶"
    },
    {
      src: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Heart-shaped love symbols decoration",
      title: "爱心装饰"
    },
    {
      src: "https://images.unsplash.com/photo-1529258283598-8d6fe60b27f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Romantic couple silhouette at beach",
      title: "海边漫步"
    },
    {
      src: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Beautiful red roses in romantic setting",
      title: "浪漫晚餐"
    },
    {
      src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Golden sunset romantic landscape",
      title: "金色黄昏"
    }
  ];

  return (
    <section id="gallery" className="py-20" data-testid="photo-gallery">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-romantic font-bold text-center gradient-text mb-8" data-testid="gallery-title">
          美好回忆相册
        </h2>
        <p className="text-center text-muted-foreground mb-12 text-lg" data-testid="gallery-hint">
          ✨ 点击任意照片，感受爱心雨的浪漫惊喜 ✨
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="gallery-grid">
          {photos.map((photo, index) => (
            <div 
              key={index}
              className="group relative overflow-hidden rounded-xl shadow-lg transform hover:scale-105 transition-all duration-300 cursor-pointer"
              onClick={handlePhotoClick}
              data-testid={`gallery-item-${index}`}
            >
              <img 
                src={photo.src}
                alt={photo.alt}
                className="w-full h-64 object-cover"
                data-testid={`gallery-image-${index}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-sm font-medium" data-testid={`gallery-caption-${index}`}>{photo.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PhotoGallery;
