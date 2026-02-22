import { ChevronRightIcon, ChevronLeftIcon } from '@heroicons/react/24/solid'
import { useState } from 'react'
import { useNavigate } from "react-router-dom";
import { useCardsData } from '@/hooks/useCards';
import { transliterate } from '@/transliterate';







const CatalogCards = () => {
  const { data: Cards = [] } = useCardsData(); 
  
  

    const navigate = useNavigate();
  // ✅ ОБЪЕКТ состояния: { cardId: текущийИндекс }
  const [imageIndexes, setImageIndexes] = useState<{ [key: number]: number }>({});

  
  // Функция для получения текущего индекса
  const getCurrentIndex = (cardId: number) => {
    return imageIndexes[cardId] || 0;
  };
  const getImages = (cardId: number): string[] => {
    const card = Cards.find(c => c.id === cardId);
    if (!card?.img) return ['/placeholder.jpg'];
    
    // API вернул ["img1.webp", "img2.webp"] — добавляем префикс!
    if (Array.isArray(card.img)) {
      return card.img.map(img => `/src/assets/object/${img}`);
    }
    
    // Если строка
    return [`/src/assets/object/${card.img}`];
  };

const goToCard = (name : string) => {
    navigate(`/catalog/${transliterate(name)}`);
  };

  // Предыдущая картинка
  const prevImage = (cardId: number) => {
  const images = getImages(cardId);
  if (!images.length) return;

  const current = getCurrentIndex(cardId);
  const newIndex = current === 0 ? images.length - 1 : current - 1;

  setImageIndexes(prev => ({ ...prev, [cardId]: newIndex }));
};
  
  // Следующая картинка  
  const nextImage = (cardId: number) => {
  const images = getImages(cardId);
  if (images.length < 2) return;

  const current = getCurrentIndex(cardId);
  const newIndex = current === images.length - 1 ? 0 : current + 1;

  setImageIndexes(prev => ({ ...prev, [cardId]: newIndex }));
};

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-x-6 md:gap-y-14 gap-y-6 p-8 w-full">
      {Cards.map((card) => {
          const images = getImages(card.id);
        const currentIndex = getCurrentIndex(card.id);
        
        return (
          <div key={card.id} className="flex flex-col group relative ">
            <div
              onClick={() => goToCard(card.name)}
             className="md:h-[400px] h-[300px] bg-[#f5c161] rounded-3xl  overflow-hidden relative cursor-pointer hover:scale-105 transition-all duration-500">
            
              {images.length > 1 && (
                <>
                  <button 
                    onClick={(e) => { e.stopPropagation(); nextImage(card.id)}} 
                    className="absolute z-10 right-2 top-1/2 -translate-y-1/2 shadow-2xl rounded-full p-5 bg-[#00000088] hover:scale-105 transition-all duration-200 text-white active:scale-75 active:bg-white opacity-0 md:group-hover:opacity-100 group-hover:opacity-100"
                  >
                    <ChevronRightIcon className="w-6 h-6" />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); prevImage(card.id)}}
                    className="absolute z-10 left-2 top-1/2 -translate-y-1/2 shadow-2xl rounded-full p-5 bg-[#00000088] hover:scale-105 transition-all duration-200 text-white active:scale-75 active:bg-white opacity-0 md:group-hover:opacity-100 group-hover:opacity-100"
                  >
                    <ChevronLeftIcon className="w-6 h-6" />
                  </button>
                </>
              )}
              
            
              <div
              style={{transform: `translateX(-${currentIndex * 100}%)`,}}
               className="flex h-full transition-transform duration-300 ease-in-out">
               {images.map((img, index) => (
                    <img
                    key={index}
                    src={img}
                    alt={card.name}
                    className="w-full h-full object-cover flex-shrink-0"
                    />
                ))}
              </div>
            </div>
            
            {/* Инфо */}
            <div className="grid grid-cols-2 gap-2 px-4 pt-4">
              <div className="font-evolventaBold">{card.name}</div>
              <div className="font-evolventaBold text-[1.3em] text-right">
                {card.price.toLocaleString()} $
              </div>
              <div className="text-[#646464] text-[0.9em]">{card.city}</div>
              <div className="text-[#646464] text-[0.9em] text-right">{card.info}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CatalogCards