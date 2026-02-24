import { useState, useEffect, useCallback } from 'react';
import { ChevronRightIcon, ChevronLeftIcon } from '@heroicons/react/24/solid';
import { useSwipeable } from 'react-swipeable';
import img1 from '@/assets/workers/p1.webp?url';
import img2 from '@/assets/workers/p2.webp?url';
import img3 from '@/assets/workers/p3.webp?url';
import img4 from '@/assets/workers/p4.webp?url';
import img5 from '@/assets/workers/p5.webp?url';

interface Card {
  id: number;
  name: string;
  info: string;
  img: string;
}

const Cards: Card[] = [
  {
    id: 1,
    name: "Абрамов Роман Николаевич",
    info: "Риэлтор", 
    img: img1
  },
  {
    id: 2,
    name: "Лозовая Татьяна Викторовна",
    info: "Специалист по новостройкам и загородной недвижимости", 
    img: img2
  },
  {
    id: 3,
    name: "Силкина Наталья Васильевна",
    info: "Риэлтор", 
    img: img3
  },
  {
    id: 4,
    name: "Чеканюк Сергей Викторович",
    info:`Руководитель филиала "Московский"`, 
    img: img4
  },
  {
    id: 5,
    name: "Горшкова Ирина Олеговна",
    info: "Оценщик недвижимости", 
    img: img5
  },
  {
    id: 6,
    name: "MIRAD6",
    info: "строится", 
    img: img2
  },
];

const Items = () => {
  const [startIndex, setStartIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(1);
  // const [isTransitioning, setIsTransitioning] = useState(true);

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
  // const extendedCards = [...Cards, ...Cards];

  const next = useCallback(() => {
    setStartIndex((prev) => {
      // Если дошли до конца основного списка, прыгаем в начало (индекс 0)
      if (prev >= Cards.length - visibleCount) {
        return 0;
      }
      return prev + 1;
    });
  }, [Cards.length, visibleCount]);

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
        {Cards.map((card, idx) => (
          <div
            key={idx}
            style={{ flex: `0 0 ${100 / visibleCount}%` }}
            className="h-full px-2" // Заменяем gap на padding для точности расчета
          >
            <div className="flex flex-col h-full w-full">
              <div className="relative flex-grow bg-[#f5c161] rounded-3xl overflow-hidden cursor-pointer hover:scale-[1.02] transition-transform duration-500">
                <img 
                  className="absolute inset-0 w-full h-full object-cover object-top" 
                  src={card.img} 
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