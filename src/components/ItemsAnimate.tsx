import { useState, useEffect } from 'react'
// import { AnimatePresence, motion } from 'framer-motion';
import { useSwipeable } from 'react-swipeable';

import { ChevronRightIcon, ChevronLeftIcon } from '@heroicons/react/24/solid';
// import img1 from '@/assets/object/1.webp?url'
// import img2 from '@/assets/object/2.webp?url'
// import img3 from '@/assets/object/3.webp?url'
// import img5 from '@/assets/object/5.webp?url'
// import img6 from '@/assets/object/6.webp?url'
import { useCardsData } from '@/hooks/useCards';
import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { transliterate } from '@/transliterate';










const Items = () => {
  const navigate = useNavigate();
  const goToCard = (name : string) => {
      navigate(`/catalog/${transliterate(name)}`);
    };
  // const VISIBLE_COUNT = 3;
    const { data: Cards = [] } = useCardsData();  
    const [startIndex, setStartIndex] = useState(0);
    const [visibleCount, setVisibleCount] = useState(1);
    
    
    // const [isTransitioning, setIsTransitioning] = useState(true);

     const getImages = (cardImg: string | string[] | null): string[] => {
        if (!cardImg) return ['/placeholder.jpg'];
        
        if (Array.isArray(cardImg)) {
          return cardImg.map(img => `/src/assets/object/${img}`);
        }
        return [`/src/assets/object/${cardImg}`];
      };
  
    // Определяем количество видимых карточек
    useEffect(() => {
      const handleResize = () => {
        setVisibleCount(window.innerWidth < 768 ? 1 : 3);
      };
      handleResize();
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }, []);
  
    // Удваиваем массив для бесшовного перехода
    const extendedCards = [...Cards, ...Cards];
  
    const next = useCallback(() => {
      setStartIndex((prev) => {
        // Если дошли до конца основного списка, прыгаем в начало (индекс 0)
        if (prev >= Cards.length - 1) {
          return 0;
        }
        return prev + 1;
      });
    }, []);
  
    const prev = useCallback(() => {
      setStartIndex((prev) => {
        if (prev <= 0) {
          return Cards.length - 1;
        }
        return prev - 1;
      });
    }, []);
  
    const handlers = useSwipeable({
      onSwipedLeft: () => next(),
      onSwipedRight: () => prev(),
    });
  
    // Расчет смещения в процентах
    // Каждая карточка занимает 100% / visibleCount
    const offset = startIndex * (100 / visibleCount);
  
    return (
      <div className=" w-full overflow-hidden h-[55vh] px-4">
        <div
          {...handlers}
          style={{ 
            transform: `translateX(-${offset}%)`,
            transition: 'transform 500ms ease-in-out'
          }}
          className="flex h-full"
        >
          {extendedCards.map((card, idx) => (
            <div
              onClick={() => goToCard(card.name)}
              key={idx}
              style={{ flex: `0 0 ${100 / visibleCount}%` }}
              className="h-full px-2" // Заменяем gap на padding для точности расчета
            >
              <div className="flex flex-col h-full w-full">
                <div className="relative flex-grow bg-[#f5c161] rounded-3xl overflow-hidden cursor-pointer hover:scale-[1.02] transition-transform duration-500">
                  <img 
                    className="absolute inset-0 w-full h-full object-cover" 
                    src={getImages(card.img)[0]} 
                    alt={card.name} 
                  />
                </div>
                <div className="flex-shrink-0 py-4">
                  <div className="font-bold text-lg">{card.name}</div>
                  <div className="text-[#646464] text-sm">{card.info}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
  
        {/* Кнопки навигации */}
        <div className="hidden md:block">
          <button
            onClick={prev}
            className="absolute left-32 top-1/2 -translate-y-1/2 z-20 bg-white border rounded-full p-3 shadow-lg hover:bg-[#f5c161] transition-colors"
          >
            <ChevronLeftIcon className="w-6 h-6" />
          </button>
          <button
            onClick={next}
            className="absolute right-32 top-1/2 -translate-y-1/2 z-20 bg-white border rounded-full p-3 shadow-lg hover:bg-[#f5c161] transition-colors"
          >
            <ChevronRightIcon className="w-6 h-6" />
          </button>
        </div>
      </div>
    );
  };
  
  export default Items;