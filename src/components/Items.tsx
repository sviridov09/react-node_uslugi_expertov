import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRightIcon, ChevronLeftIcon } from '@heroicons/react/24/solid';
import img1 from '@/assets/object/1.webp?url'
import img2 from '@/assets/object/2.webp?url'
import img3 from '@/assets/object/3.webp?url'
import img5 from '@/assets/object/5.webp?url'
import img6 from '@/assets/object/6.webp?url'




interface Card {
  id: number,
  name: string
  city: string,
  info: string,
  price: number,
  img: string
}


 export const Cards : Card[] = [
  {
  id: 1,
  name : "MIRAD1",
  city: "MIRAD CITY",
  info: "стоится", 
  price: 1255553,
  img: img1
  },
  {
  id: 2,
  name : "MIRAD2",
  city: "MIRAD CITY",
  info: "стоится", 
  price: 124444444444443,
  img: img2
  },
  {
  id: 3,
  name : "MIRAD3",
  city: "MIRAD CITY",
  info: "стоится", 
  price: 123312313,
  img: img3
  },
  {
  id: 4,
  name : "MIRAD4",
  city: "MIRAD CITY",
  info: "стоится", 
  price: 11111,
  img: img3
  },
  {
  id: 5,
  name : "MIRAD5",
  city: "MIRAD CITY",
  info: "стоится", 
  price: 11555555555111,
  img: img5
  },
   {
  id: 6,
  name : "MIRAD6",
  city: "MIRAD CITY",
  info: "стоится", 
  price: 16666661,
  img: img6
  },
]





const Items = () => {
  const VISIBLE_COUNT = 3;
  const [startIndex, setStartIndex] = useState(0);
  
  
  const visibleCards = Array.from(
    { length: VISIBLE_COUNT },
    (_, i) => Cards[(startIndex + i) % Cards.length]
  );
  
  const next = () => {
    setDirection('right');
    setStartIndex((index) => (index + 1) % Cards.length);
  };
  
  const prev = () => {
    setDirection('left');
    setStartIndex((index) =>
      (index - 1 + Cards.length) % Cards.length
    );
  };
const [direction, setDirection] = useState<'left' | 'right'>('right');

  
  return (

    <div className=' flex h-[50vh] flex-row gap-5'>
      <button onClick={next}  className='absolute right-32 top-1/2 -translate-y-1/2 border shadow-2xl rounded-full p-5 hover:bg-[#f5c161] transition-colors duration-500 hover:text-white active:scale-110'><ChevronRightIcon className="w-6 h-6" /></button>
      <button onClick={prev} className='absolute left-32 top-1/2 -translate-y-1/2 border shadow-2xl rounded-full p-5 hover:bg-[#f5c161] transition-colors duration-500 hover:text-white active:scale-110'> <ChevronLeftIcon className="w-6 h-6" /></button>
       <AnimatePresence mode="wait">
        <motion.div
            key={startIndex}
            initial={{
              opacity: 0,
              x: direction === 'right' ? 80 : -80
            }}
            animate={{ opacity: 1, x: 0 }}
            exit={{
              opacity: 0,
              x: direction === 'right' ? -80 : 80
            }}
            transition={{ duration: 0.5 }}
            className="flex w-full gap-5"
          >
      { visibleCards.map((card) => (
        <div key={card.id} 
        className='flex flex-col h-full w-[calc(33%_-_20px)]'>
        <div className=' flex bg-[#f5c161] h-full flex-col justify-center items-center gap-y-2 rounded-3xl overflow-hidden'>
          <img className='w-full h-full' src={card.img} alt="" />
        </div>
        <div className='grid grid-cols-2 px-5 pt-4 [&>*:nth-child(2n)]:text-right'>
          <div className='font-evolventaBold'>{card.name}</div>
          <div className='font-evolventaBold text-[1.3em]'>{card.price} $</div>
          <div className='text-[#646464] text-[0.9em]'>{card.city}</div>
          <div className='text-[#646464] text-[0.9em]'>{card.info}</div>
        </div>
      </div>
    ))}
      </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Items;