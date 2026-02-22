import { useParams, Link } from "react-router-dom";
import { useCardsData } from "../hooks/useCards";
import { transliterate } from "@/transliterate";
import { ImageSlider } from "@/components/ImageSlider";
import { ShareIcon } from '@heroicons/react/24/solid';
import { useState, useEffect } from "react";
import { createPortal } from 'react-dom';
import { useSwipeable } from 'react-swipeable';



export const ApartPage = () => {
  const { name, apartmentName } = useParams<{ name: string; apartmentName: string; }>();
  const { data: Cards = [] } = useCardsData();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);


  const card = Cards.find(c => transliterate(c.name) === name);
  const apartment = card?.apartments?.find(a => transliterate(a.complexName) === apartmentName);

  useEffect(() => {
    if (activeIndex !== null) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "auto";
  }

  return () => {
    document.body.style.overflow = "auto";
  };
}, [activeIndex]);


const nextImage = () => {
  setActiveIndex(prev => (prev === null ? 0 : (prev + 1) % images.length));
};

const prevImage = () => {
  setActiveIndex(prev => (prev === null ? images.length - 1 : (prev - 1 + images.length) % images.length));
};



const handlers = useSwipeable({
  onSwipedLeft: nextImage,
  onSwipedRight: prevImage,
  onSwipedUp: () => setActiveIndex(null),    
  onSwipedDown: () => setActiveIndex(null), 
  preventScrollOnSwipe: true,
});


if (!card) return <div>Комплекс не найден</div>;
if (!apartment) return <div>Квартира не найдена</div>;
  
  const images = Array.isArray(apartment.complexImg)
    ? apartment.complexImg.map(i => `/src/assets/apartImg/${i}`)
    : apartment.complexImg 
      ? [`/src/assets/apartImg/${apartment.complexImg}`]
      : ['/placeholder.jpg'];

  return (
    <section className="relative flex flex-col w-full z-20 bg-white px-10 md:px-60 border-t-2 border-[#c5c5c594] pt-24 md:pt-36">
      <div className="md:w-3/5 flex flex-col">
       <div className="flex flex-row justify-between"> 
          <p className="font-evolventaBold md:text-[2rem] text-[2rem]">
            {apartment.complexRooms}-к квартира, {apartment.complexSqrt} м<sup>2</sup> в <br />
            <Link to={`/catalog/${transliterate(card.name)}`} className="text-[#f5c161] hover:text-[#f8a917] ml-2">
              {card.name}
            </Link>
          </p> 
          <div className="hover:bg-[#f5c161] hover:text-white cursor-pointer rounded-full w-14 h-14 items-center  p-3"><ShareIcon className=" hover:scale-125 transition-all" /></div>
        </div>

        <div className="w-full  py-10 mt-8 flex flex-col">
         <div className="h-[55vh]"> <ImageSlider images={images} alt={apartment.complexName} /></div>

          {images && images.length > 1 && (
            <div className="flex flex-row w-full h-1/4 gap-3 mt-4 flex-wrap">
              {images.map((image, index) => (
                <img
                  onClick={() => setActiveIndex(index)}
                  key={index}
                  src={image}
                  alt={apartment.complexName}
                  style={{ width: `${60 / images.length}% ` }}
                  className="object-cover pointer-events-auto h-full rounded-lg aspect-square cursor-pointer hover:scale-110 transition-all"
                />
              ))}
            </div>
          )}
        </div>
      </div>
      {activeIndex !== null && createPortal(
        <div
        {...handlers}
         className="fixed inset-0 bg-black/90 z-[9999] flex items-center justify-center">
          
          {/* Закрыть */}
          <button
            onClick={() => setActiveIndex(null)}
            className="absolute top-6  right-8 text-white text-4xl w-14 h-14 items-center cursor-pointer hover:bg-black/50 transform rounded-full transition-all hover:scale-110 active:scale-90"
          >
            ×
          </button>

          {/* Предыдущая */}
          <button
            onClick={nextImage}
            className="absolute left-16 hidden md:block  bg-[#f5c161] rounded-full w-14 h-14 items-center transform -translate-y-1/2 transition-all hover:scale-105 active:scale-90 hover:bg-[#f8a917] text-white text-4xl"
          >
            ‹
          </button>

          {/* Картинка */}
          <img
            src={images[activeIndex]}
            alt=""
            className="max-h-[90vh] max-w-[90vw] object-contain"
          />

          {/* Следующая */}
          <button
            onClick={prevImage}
            className="absolute right-16 hidden md:block bg-[#f5c161] rounded-full w-14 h-14 items-center transform -translate-y-1/2 transition-all hover:scale-105 active:scale-90 hover:bg-[#f8a917] text-white text-4xl"
          >
            ›
          </button>
        </div>
      , document.body)
      }
    </section>
  );
};