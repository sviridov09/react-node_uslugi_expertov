import { useState } from 'react';
import { useSwipeable } from 'react-swipeable';
import { ChevronRightIcon, ChevronLeftIcon } from '@heroicons/react/24/solid';

interface ImageSliderProps {
  images: string[];
  alt?: string;
}

export const ImageSlider = ({ images, alt = "Слайд" }: ImageSliderProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () => {
    setCurrentIndex((idx) => (idx + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((idx) => (idx - 1 + images.length) % images.length);
  };

  const handlers = useSwipeable({
    onSwipedLeft: nextImage,
    onSwipedRight: prevImage,
    preventScrollOnSwipe: true,
  });

  if (!images || images.length === 0) {
    return <div className="w-full h-full bg-gray-200 flex items-center justify-center">Нет изображений</div>;
  }

  return (
    <div {...handlers} className="relative flex w-full h-full overflow-hidden rounded-3xl group">
      {/* Контейнер слайдера */}
      <div
        className="flex h-full transition-transform duration-700 ease-in-out"
        style={{
          transform: `translateX(-${currentIndex * 100}%)`,
          width: `${images.length * 100}%`,
        }}
      >
        {images.map((img, index) => (
          <div key={index} className="h-full w-full flex-shrink-0 relative">
            <img
              src={img}
              alt={`${alt} - ${index + 1}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent z-10" />
          </div>
        ))}
      </div>

      {/* Кнопки навигации */}
      {images.length > 1 && (
        <>
          <button
            onClick={(e) => { e.stopPropagation(); prevImage(); }}
            className="absolute left-8 hidden md:block top-1/2 -translate-y-1/2 z-30 bg-white/20 hover:bg-white/40 backdrop-blur-xl border-2 border-white/30 rounded-full p-4 shadow-2xl hover:scale-110 transition-all duration-300 text-white opacity-0 group-hover:opacity-100"
          >
            <ChevronLeftIcon className="w-8 h-8" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); nextImage(); }}
            className="absolute right-8 hidden md:block top-1/2 -translate-y-1/2 z-30 bg-white/20 hover:bg-white/40 backdrop-blur-xl border-2 border-white/30 rounded-full p-4 shadow-2xl hover:scale-110 transition-all duration-300 text-white opacity-0 group-hover:opacity-100"
          >
            <ChevronRightIcon className="w-8 h-8" />
          </button>
        </>
      )}

      {/* Индикаторы */}
      {images.length > 1 && (
        <div className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-20 w-[90%] md:w-[70%] lg:w-[60%] flex gap-2 bg-black/30 backdrop-blur-xl px-4 py-2 rounded-2xl">
          {images.map((_, index) => (
            <div
              key={index}
              className={`flex-1 h-1 rounded-full transition-all duration-300 ${
                index === currentIndex ? 'bg-yellow-400 scale-y-125 shadow-lg shadow-yellow-400/50' : 'bg-white/60'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};