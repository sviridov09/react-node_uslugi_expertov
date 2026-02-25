import { useParams, Link } from "react-router-dom";
import { useCardsData } from "../hooks/useCards";
import { transliterate } from "@/transliterate";
import { ImageSlider } from "@/components/ImageSlider";
import { ShareIcon } from '@heroicons/react/24/solid';
import { useState, useEffect } from "react";
import { createPortal } from 'react-dom';
import { useSwipeable } from 'react-swipeable';
import NumCode from '@/components/PhoneNum'
import TextField from '@mui/material/TextField';



import { 
   KeyIcon, Square3Stack3DIcon, ViewColumnsIcon, PhotoIcon, PhoneIcon,
  HomeModernIcon, TvIcon, PuzzlePieceIcon, ArrowsPointingOutIcon, 
  ArrowLeftEndOnRectangleIcon, BuildingLibraryIcon, WrenchIcon, SparklesIcon 
} from '@heroicons/react/24/solid';




export const ApartPage = () => {
  const { name, apartmentName } = useParams<{ name: string; apartmentName: string; }>();
  const { data: Cards = [] } = useCardsData();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);

  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);


  const card = Cards.find(c => transliterate(c.name) === name);
  const apartment = card?.apartments?.find(a => transliterate(a.complexName) === apartmentName);
  const [copied, setCopied] = useState(false);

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
    ? apartment.complexImg.map(i => `/object/${i}`)
    : apartment.complexImg 
      ? [`/object/${apartment.complexImg}`]
      : ['/placeholder.jpg'];

      
      const handleShare = async () => {
        try {
          await navigator.clipboard.writeText(window.location.href);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch (err) {
          console.error(err);
        }
      };

  return (
    <>
    <section className=" flex flex-row justify-center md:justify-normal gap-x-10 w-full z-20 bg-white px-10 items-start md:px-60 border-t-2 border-[#c5c5c594] py-24">
      <div className="md:w-3/5 flex flex-col relative">
       <div className="flex flex-row justify-between "> 
      {isMobile && (
        <button onClick={() => setShowModal(true)} className="fixed md:hidden bottom-16 left-1/2 -translate-x-1/2 
                   bg-black text-white px-8 py-4 
                   rounded-full shadow-xl z-50 hover:scale-110 transition-all font-evolventaBold active:scale-90">Оставить заявку</button>
      )}
          <p className="font-evolventaBold md:text-[2.5rem] text-[2rem]">
            {apartment.complexRooms}-к квартира, {apartment.complexSqrt} м<sup>2</sup> в <br />
            <Link to={`/catalog/${transliterate(card.name)}`} className="text-[#f5c161] hover:text-[#f8a917] ml-2">
              {card.name}
            </Link>
          </p> 
          <div className="relative inline-flex overflow-hidden">
          <button onClick={handleShare} className="hover:bg-[#f5c161] hover:text-white cursor-pointer rounded-full w-14 h-14 items-center active:bg-[#f8a917] active:scale-110 transition-transform p-3"><ShareIcon className=" hover:scale-125 transition-all" /></button>
          <div
            className={`absolute w-max -top-10 left-1/2 -translate-x-1/2 
            bg-black text-white text-sm px-3 py-1 rounded-lg 
            shadow-lg transition-all duration-300
            ${copied ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none"}`}
          >
            Ссылка скопирована
          </div>
          </div>
        </div>

        <div className="w-full  py-10 mt-8 flex flex-col ">
         <div className="h-[55vh]"> <ImageSlider images={images} alt={apartment.complexName} /></div>

          {images && images.length > 1 && (
            <div className="flex flex-row w-full h-1/4 gap-3 mt-4 flex-wrap">
              {images.map((image, index) => (
                <img
                  onClick={() => setActiveIndex(index)}
                  key={index}
                  src={image}
                  alt={apartment.complexName}
                  style={{ width: `${60 / images.length}%` }}
                  className="object-cover pointer-events-auto h-full rounded-lg aspect-square cursor-pointer hover:scale-110 transition-all"
                />
              ))}
            </div>
          )}
        </div>
      </div>
     {(showModal || !isMobile) &&  (
      
         
         
            

      <div className=" flex bg-white fixed bottom-5 flex-col md:w-2/6 z-50 px-10 py-10 gap-y-10 shadow-xl md:sticky md:top-32  border rounded-3xl">
        <div className="flex flex-row gap-x-5 items-end relative">
          <p className="text-[2rem] font-evolventaBold leading-none">{Number(apartment.complexPrice)?.toLocaleString('ru-RU')} руб</p>
          <p className="">{(Number(apartment.complexPrice) / Number(apartment.complexSqrt)).toFixed(1)} ₽/м<sup>2</sup></p>
          <button onClick={()=> setShowModal(false)} className="absolute top-0 hover:scale-110 transition-all active:scale-90 right-0 font-evolventaBold z-50 pointer-events-auto bg-black text-white block p-2 rounded-full md:hidden">Х</button>
        </div>
        <div className="flex gap-x-4 items-center">
          <p className="flex items-center">
            {apartment.complexRooms}-к квартира
          </p>

          <span className="w-1.5 h-1.5 bg-black rounded-full"></span>

          <p className="flex items-center">
            {apartment.complexSqrt} м<sup>2</sup>
          </p>

          <span className="w-1.5 h-1.5 bg-black rounded-full"></span>

          <p className="flex items-center">
            {apartment.complexLvl} этаж
          </p>
        </div>

          <div className="flex flex-col w-full gap-y-5">
            <TextField
              id="outlined-basic"
              label="Имя"
              sx={{
                    '& fieldset': { borderRadius: '14px' },
                  }}
              />
              <NumCode />
          </div>
          <div className="flex flex-col">
            
            <div className="flex flex-row gap-x-3">
            <button 
              type='submit'
              className='bg-[#000000] text-white w-full font-evolventaBold active:scale-110 z-10 rounded-full px-6 py-4 hover:bg-[#e8a429] transition-all duration-500'>
                  Оставить заявку
            </button>
            <button className="items-center justify-center  rounded-full bg-black text-white p-5 hover:bg-[#e8a429] transition-all active:scale-110"><PhoneIcon className="w-5 h-5"/></button>
            </div>
          </div>

        

      </div>
      
      )}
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
    <section className="relative flex flex-col w-full z-20 bg-white px-10 md:px-60  pt-10">
      <h1>Описание</h1>
          <div className='md:w-3/5 py-10'>
            <div className="prose prose-sm  
                          [&_h1]:mb-4 [&_h1]:mt-3 [&_h1]:text-base [&_h1]:font-normal 
                          [&_span]:text-base [&_span]:font-normal [&_br]:hidden leading-relaxed"
              dangerouslySetInnerHTML={{ __html: apartment.complexDiscrib || "" }} />
            </div>
    </section>
    <section className="relative flex flex-col w-full z-20 bg-white px-10 md:px-60  pt-10">
     <h1 className="text-[3rem] ">Параметры</h1>
            <div className='py-5 grid grid-cols-1 md:grid-cols-3 md:w-3/5 gap-x-10 gap-y-8'>

             
              <div className='flex flex-row gap-x-5 items-center'>
                <div className='max-w-14 max-h-14 p-3 border-[1px] border-[#c5c5c594] rounded-full '>
                  <PuzzlePieceIcon className='w-full h-full' />
                </div>
                <div className='flex flex-col'>
                  <p className='text-[#8a8989] text-sm'>Площадь</p>
                  <p>{apartment.complexSqrt} м<sup>2</sup></p>
                </div>
              </div>

              <div className='flex flex-row gap-x-5 items-center'>
                <div className='max-w-14 max-h-14 p-3 border-[1px] border-[#c5c5c594] rounded-full '>
                  <KeyIcon className='w-full h-full' />
                </div>
                <div className='flex flex-col'>
                  <p className='text-[#8a8989] text-sm'>Срок сдачи</p>
                  <p>{apartment.complexFinish}</p>
                </div>
              </div>

              <div className='flex flex-row gap-x-5 items-center'>
                <div className='max-w-14 max-h-14 p-3 border-[1px] border-[#c5c5c594] rounded-full '>
                  <HomeModernIcon className='w-full h-full' />
                </div>
                <div>
                  <p className='text-[#8a8989] text-sm'>Тип недвижимости</p>
                  <p>{apartment.complexType}</p>
                </div>
              </div>


              <div className='flex flex-row gap-x-5 items-center'>
                <div className='max-w-14 max-h-14 p-3 border-[1px] border-[#c5c5c594] rounded-full '>
                  <ArrowsPointingOutIcon className='w-full h-full' />
                </div>
                <div>
                  <p className='text-[#8a8989] text-sm'>Высота потолка</p>
                  <p>{apartment.complexHight}</p>
                </div>
              </div>
              
              <div className='flex flex-row gap-x-5 items-center'>
                <div className='max-w-14 max-h-14 p-3 border-[1px] border-[#c5c5c594] rounded-full '>
                  <ArrowLeftEndOnRectangleIcon className='w-full h-full' />
                </div>
                <div>
                  <p className='text-[#8a8989] text-sm'>Парковка</p>
                  <p>{apartment.complexParking}</p>
                </div>
              </div>

              <div className='flex flex-row gap-x-5 items-center'>
                <div className='max-w-14 max-h-14 p-3 border-[1px] border-[#c5c5c594] rounded-full '>
                  <BuildingLibraryIcon className='w-full h-full' />
                </div>
                <div>
                  <p className='text-[#8a8989] text-sm'>Тип комплекса</p>
                  <p>{apartment.comlexBuilding}</p>
                </div>
              </div>

               <div className='flex flex-row gap-x-5 items-center'>
                <div className='max-w-14 max-h-14 p-3 border-[1px] border-[#c5c5c594] rounded-full '>
                  <WrenchIcon className='w-full h-full' />
                </div>
                <div>
                  <p className='text-[#8a8989] text-sm'>Отделка</p>
                  <p>{apartment.complexRepair}</p>
                </div>
              </div>


              <div className='flex flex-row gap-x-5 items-center'>
                <div className='max-w-14 max-h-14 p-3 border-[1px] border-[#c5c5c594] rounded-full '>
                  <SparklesIcon className='w-full h-full' />
                </div>
                <div>
                  <p className='text-[#8a8989] text-sm'>Удобства</p>
                  <p>  {apartment.complexAmenities?.join('\n')}</p>
                </div>
              </div>

               <div className='flex flex-row gap-x-5 items-center'>
                <div className='max-w-14 max-h-14 p-3 border-[1px] border-[#c5c5c594] rounded-full '>
                  <Square3Stack3DIcon className='w-full h-full' />
                </div>
                <div>
                  <p className='text-[#8a8989] text-sm'>Этажность</p>
                  <p>  {apartment.complexLvl}</p>
                </div>
              </div>

              <div className='flex flex-row gap-x-5 items-center'>
                <div className='max-w-14 max-h-14 p-3 border-[1px] border-[#c5c5c594] rounded-full '>
                  <TvIcon className='w-full h-full' />
                </div>
                <div>
                  <p className='text-[#8a8989] text-sm'>Мебель</p>
                  <p>  {apartment.complexFurn}</p>
                </div>
              </div>

              <div className='flex flex-row gap-x-5 items-center'>
                <div className='max-w-14 max-h-14 p-3 border-[1px] border-[#c5c5c594] rounded-full '>
                  <ViewColumnsIcon className='w-full h-full' />
                </div>
                <div>
                  <p className='text-[#8a8989] text-sm'>Количество комнат</p>
                  <p>  {apartment.complexRooms}</p>
                </div>
              </div>

              <div className='flex flex-row gap-x-5 items-center'>
                <div className='max-w-14 max-h-14 p-3 border-[1px] border-[#c5c5c594] rounded-full '>
                  <PhotoIcon className='w-full h-full' />
                </div>
                <div>
                  <p className='text-[#8a8989] text-sm'>Вид из окна</p>
                  <p>  {apartment.complexView}</p>
                </div>
              </div>

            </div>

            <div className="py-10 md:w-3/5 ">
              <h1 className="pb-10 text-[2rem] md:text-[3rem]">Условия покупки</h1>
              <div className="space-y-2 gap-y-2 flex flex-col">
                <div className="flex items-end">
                  <span className="whitespace-nowrap">Рассрочка</span>
                  <span className="dots mx-2 flex-1 border-b border-dotted border-gray-400"></span>
                  <span className="whitespace-nowrap">{apartment.complexBuyRent}</span>
                </div>

                <div className="flex items-end">
                  <span className="whitespace-nowrap">Обременение</span>
                  <span className="dots mx-2 flex-1 border-b border-dotted border-gray-400"></span>
                  <span className="whitespace-nowrap">{apartment.complexEncumbrance}</span>
                </div>

                 <div className="flex items-end">
                  <span className="whitespace-nowrap">Переуступка</span>
                  <span className="dots mx-2 flex-1 border-b border-dotted border-gray-400"></span>
                  <span className="whitespace-nowrap">{apartment.compplexAssignation}</span>
                </div>

                 <div className="flex items-end">
                  <span className="whitespace-nowrap">Право собственности</span>
                  <span className="dots mx-2 flex-1 border-b border-dotted border-gray-400"></span>
                  <span className="whitespace-nowrap">{apartment.complexProprietorship}</span>
                </div>
              </div>
            </div>

        
      
     
    </section>
    </>
  );
};