const PhotoGallery = () => {
  const handlePhotoClick = () => {
    // 触发爱心雨效果
    if ((window as any).createHeartRain) {
      (window as any).createHeartRain();
    }
  };

  const photos = [
    {
      src: "/source/imgs/02.jpg",
      alt: "爱情图片2",
      title: "美好回忆2"
    },
    {
      src: "/source/imgs/01.jpg",
      alt: "爱情图片1", 
      title: "美好回忆1"
    },
    {
      src: "/source/imgs/03.jpg",
      alt: "爱情图片3",
      title: "美好回忆3"
    },
    {
      src: "/source/imgs/04.jpg",
      alt: "爱情图片4",
      title: "美好回忆4"
    },
    {
      src: "/source/imgs/05.jpg",
      alt: "爱情图片5",
      title: "美好回忆5"
    }
  ];

  // 分离原始图片和新添加的图片
  const originalPhotos = photos.slice(0, 2);
  const newPhotos = photos.slice(2);

  return (
    <section id="gallery" className="py-20" data-testid="photo-gallery">
      <div className="container mx-auto px-6">
        <div className="flex justify-center items-center relative mb-12" data-testid="gallery-container">
            {/* 心电图连接带爱心 */}
            <div className="absolute flex items-center justify-center z-0 w-full">
              {/* 心电图线条 */}
              <svg width="120" height="20" viewBox="0 0 120 20" className="text-red-500">
                <path d="M0,10 L20,10 L25,4 L30,16 L35,4 L40,16 L45,4 L50,10 L60,10 L70,10 L75,4 L80,16 L85,4 L90,16 L95,4 L100,10 L120,10" 
                      fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              
              {/* 独立的爱心元素 */}
              <div className="absolute inset-0 flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 24 24" className="text-red-500 z-10">
                  <path d="M12,21.35 L10.55,20.03 C5.4,15.36 2,12.28 2,8.5 C2,5.42 4.42,3 7.5,3 C9.24,3 10.91,3.81 12,5.08 C13.09,3.81 14.76,3 16.5,3 C19.58,3 22,5.42 22,8.5 C22,12.28 18.6,15.36 13.45,20.03 L12,21.35 Z" 
                        fill="currentColor" />
                </svg>
              </div>
            </div>
            
            {originalPhotos.map((photo, index) => (
              <div 
                key={index}
                className="group relative overflow-hidden rounded-full shadow-lg transform hover:scale-110 transition-all duration-300 cursor-pointer z-10 mx-4 sm:mx-6 md:mx-8 w-24 sm:w-32 md:w-40 h-24 sm:h-32 md:h-40 flex items-center justify-center"
                onClick={handlePhotoClick}
                data-testid={`gallery-item-${index}`}
              >
                <div className="w-full h-full overflow-hidden rounded-full">
                  <img 
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover transform scale-110 !important"
                    style={{ objectFit: 'cover', minWidth: '100%', minHeight: '100%' }}
                    data-testid={`gallery-image-${index}`}
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
        </div>
        
        <h2 className="text-4xl md:text-5xl font-romantic font-bold text-center gradient-text mb-8" data-testid="gallery-title">
          美好回忆相册
        </h2>
        <p className="text-center text-muted-foreground mb-12 text-lg" data-testid="gallery-hint">
          ✨ 点击任意照片，感受爱心雨的浪漫惊喜 ✨
        </p>

        {/* 新添加的照片展示区 */}
        <div className="flex justify-center flex-wrap gap-8 mt-8" data-testid="additional-photos-container">
          {newPhotos.map((photo, index) => (
            <div 
              key={index + 2} // 保持key与原始图片不冲突
              className="group relative overflow-hidden rounded-lg shadow-lg transform hover:scale-110 transition-all duration-300 cursor-pointer w-48 h-32 flex items-center justify-center"
              onClick={handlePhotoClick}
              data-testid={`additional-gallery-item-${index}`}
            >
              <div className="w-full h-full overflow-hidden rounded-lg">
                <img 
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover transform scale-110 !important"
                  style={{ objectFit: 'cover', minWidth: '100%', minHeight: '100%' }}
                  data-testid={`additional-gallery-image-${index}`}
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PhotoGallery;
