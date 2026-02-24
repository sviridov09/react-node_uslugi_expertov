// import React from "react";
// import main from '@/assets/images/qq.jpg';

import Items from '@/components/ItemsAnimate';
import Items2 from '@/components/Items2';

// import Spec from '@/components/Spec';
import Modal from '@/components/ModalTXTForm';
import { useEffect, useState } from 'react';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import YandexReviewsIframe from '@/components/Reviews';
import SplitText from '@/components/SplitText';
import { AnimatePresence, motion } from "framer-motion";
// import FadeContent from '@/components/FadeContent'
// import Magnet from '@/components/Magnet'
// import Back from '@/assets/images/image97.svg?url';
// import Back2 from '@/assets/images/image5.svg?url';
import titleVideo from '@/assets/videos/Uslugi.webm?url';
// import BuyType from '@/components/BuyType';
// import RentType from '@/components/RentType';
import SellType from '@/components/SellType';
import RentTypeLast from '@/components/RentTypeLast';
import cat from '@/assets/images/heven.webp?url';
import cat2 from '@/assets/images/ryaz.webp?url';
import apt1 from '@/assets/object/category-card.webp?url';
import apt2 from '@/assets/object/category-card2.webp?url';
import apt3 from '@/assets/object/category-card3.webp?url';
import apt4 from '@/assets/object/category-card4.webp?url';
import { useNavigate } from 'react-router-dom';




// или




// import SpecialTar from '@/components/SpecialTar';
// import FeedbackForm from '@/components/FeedbackForm';



const FrontPage = () => {
  const navigate = useNavigate();

   const [Active, setActive] = useState<string | null>('sell');
   const [direction, setDirection] = useState(-1);
   const { ref, inView } = useInView({  threshold: 0.5 });
    const [offsetY, setOffsetY] = useState(0);
    offsetY
  
   useEffect(() => {
      const handleScroll = () => setOffsetY(window.pageYOffset);
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    const [isModalOpen, setIsModalOpen] = useState(false);


  

  return (
   <div  className="w-full  bg-white text-white relative">
      <section className=" md:px-60  items-center  flex flex-col relative  h-[90vh]  z-30  w-full overflow-y-hidden">
        <video src={titleVideo} autoPlay muted loop className="w-full h-[90vh] object-cover absolute top-0 left-0 z-10 overflow-hidden"/>
        
        <div className='w-full items-start gap-y-5 flex flex-col py-40 z-30'>
          
          <h1 className=" relative font-evolventaBold md:text-[42px] md:w-[60%] text-[24px] rounded-xl  p-1 leading-[100%] tracking-[0] text-white">
            <SplitText delay={30} type="words"  textAlign="left" className="inline-block" text=" Поиск и подбор недвижимости для жизни и инвестиций &nbsp;в Рязани"/>
          </h1>
          <div className='flex flex-row gap-x-3 '>
            {/* <button onClick={() => setActive('buy') }  className={ `transition-all duration-500 px-4 py-1 rounded-full ${Active === 'buy' ? 'bg-[#ffffff] text-black' : 'bg-[#00000063]'}`}>Купить</button>
            <button onClick={() => setActive('rent1') } className={ `transition-all duration-500 px-4 py-1 rounded-full ${Active === 'rent1' ? 'bg-[#ffffff] text-black' : 'bg-[#00000063]'}`}>Сять</button> */}
            <button onClick={() => {setDirection(-1); setActive('sell'); } } className={ `transition-all duration-500 px-4 py-1 rounded-full ${Active === 'sell' ? 'bg-[#ffffff] text-black' : 'bg-[#00000063]'}`}>Продать</button>
            <button onClick={() => {setDirection(1); setActive('rent2');} } className={ `transition-all duration-500 px-4 py-1 rounded-full ${Active === 'rent2' ? 'bg-[#ffffff] text-black' : 'bg-[#00000063]'}`}>Купить</button>
          </div>
          {/* {Active === 'buy' && 
          <BuyType/>}
          {Active === 'rent1' && 
          <RentType/>} */}
          <AnimatePresence mode="wait">
            <motion.div
              className="w-full flex-shrink-0"
              key={Active}
              initial={{ x: direction * 600, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: direction * 500, opacity: 0 }}
              transition={{ duration: 0.4 }}
            >

          {Active === 'sell' && 
          <SellType/>}
          {Active === 'rent2' && 
          <RentTypeLast/>}
            </motion.div>
          </AnimatePresence>
        </div>
        
      </section>
      
      <Modal 
              isOpen={isModalOpen}
              hideDescription
              onClose={() => setIsModalOpen(false)}
              source="с главной страницы"
              pageTitle="Заявка с главной страницы"
            />
      
      {/* <section className=" py-10 flex flex-col items-center  relative bg-white  z-40">
        
        <Items  />
        
        
      </section> */}
      

      <section className=" md:px-60 text-black py-10 md:gap-20   flex flex-col relative    z-30  w-full overflow-y-hidden">
       <h1 className='font-evolventaBold text-[3em]'>🔥Горячие предложения</h1>
        <Items/>
        <button
        onClick={() => navigate('/catalog')}
         className='bg-[#f2f4f7] mx-auto font-evolventaBold text-center rounded-full px-8 py-4 hover:bg-[#b4b5b8] transition-colors active:scale-105 duration-500 '>Подробнее</button>
      </section>

        <section className='md:px-60 text-black my-10 z-30 md:h-[50vh] '>
          <div className='flex flex-col relative rounded-3xl overflow-hidden w-full  '>
            <img className='absolute object-cover w-full h-full z-10' src={cat} alt="" />
            <img className='absolute object-cover md:w-1/6 right-48 rounded-3xl rotate-12 h-full z-10' src={cat2} alt="" />
              <div className='flex flex-col p-6 bg-white rounded-3xl m-8 z-30 md:w-1/3'>
                <p className='text-wrap font-evolventaBold text-[2em] py-2 whitespace-pre-line'> {"Каталог\nнедвижимости"}</p>
                <p className='font-evolventa text-[1em] py-4'>PDF-каталог с лучшими предложениями по недвижимости от DDA Real Estate</p>
                <button
                 onClick={() => setIsModalOpen(true)}
                

                  className='bg-[#000000] md:w-1/2 my-5 active:scale-105 font-evolventaBold rounded-full px-6 py-4 hover:bg-[#e8a429] hover:text-black transition-colors duration-500 text-white text-[1em]'>Заказать каталог
                </button>
              </div>
          </div>
        </section>



        <section className='md:px-60 text-black py-10 gap-5   grid md:grid-cols-2 grid-cols-1 h-[100vh] relative    z-30  w-full overflow-y-hidden'>
          <div className="group relative h-full flex flex-col overflow-hidden rounded-3xl ">
            <img src={apt1} alt="" className="absolute inset-0 z-10 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 z-20 bg-white/30 backdrop-blur-md opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <div className="relative z-30 h-full md:w-1/2 flex flex-col justify-between p-8">
              <p className="text-white text-[2em] font-evolventaBold">Старты продаж</p>
              <button  onClick={() => navigate('/catalog')} className="md:w-1/2 rounded-full border border-white px-4 py-2 text-[0.8em] text-white font-evolventaBold transition-all duration-500 hover:bg-white hover:text-black active:scale-105">Подробнее</button>
            </div>
        </div>

          <div className="group relative h-full flex flex-col overflow-hidden rounded-3xl ">
            <img src={apt2} alt="" className="absolute inset-0 z-10 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 z-20 bg-white/30 backdrop-blur-md opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <div className="relative z-30 h-full md:w-1/2 flex flex-col justify-between p-8">
              <p className="text-white text-[2em] font-evolventaBold">Купим квартиру, апартаменты</p>
              <button  onClick={() => navigate('/catalog')} className="md:w-1/2 rounded-full border border-white px-4 py-2 text-[0.8em] text-white font-evolventaBold transition-all duration-500 hover:bg-white hover:text-black active:scale-105">Подробнее</button>
            </div>
        </div>
          <div className="group relative h-full flex flex-col overflow-hidden rounded-3xl ">
            <img src={apt3} alt="" className="absolute inset-0 z-10 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 z-20 bg-white/30 backdrop-blur-md opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <div className="relative z-30 h-full md:w-1/2 flex flex-col justify-between p-8">
              <p className="text-white text-[2em] font-evolventaBold">Виллы коттеджи и танхаусы</p>
              <button  onClick={() => navigate('/catalog')} className="md:w-1/2 rounded-full border border-white px-4 py-2 text-[0.8em] text-white font-evolventaBold transition-all duration-500 hover:bg-white hover:text-black active:scale-105">Подробнее</button>
            </div>
        </div>
          <div className="group relative h-full flex flex-col overflow-hidden rounded-3xl ">
            <img src={apt4} alt="" className="absolute inset-0 z-10 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 z-20 bg-white/30 backdrop-blur-md opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <div className="relative z-30 h-full md:w-1/2 flex flex-col justify-between p-8">
              <p className="text-white text-[2em] font-evolventaBold">Коммерческая недвижимость</p>
              <button  onClick={() => navigate('/catalog')} className="md:w-1/2 rounded-full border border-white px-4 py-2 text-[0.8em] text-white font-evolventaBold transition-all duration-500 hover:bg-white hover:text-black active:scale-105">Подробнее</button>
            </div>
        </div>
        </section>



        <section className='md:px-60 w-full flex flex-col px-5 py-20 gap-y-10'>
          <h1 className='text-black font-evolventaBold text-[2rem] md:text-[3rem]'>"Услуги экспертов" — международное агентство недвижимости</h1>
          <div className='grid md:grid-cols-3 gap-5 w-full'>
            <div className='flex flex-col bg-[#f2f4f7] p-4 rounded-2xl gap-y-5'>
              <p className='text-black text-[2em] font-evolventaBold w-[90%]'>15 лет на рынке недвижимости</p>
              <p className='text-[#555555] text-[1em]'>Сотрудники с юридическим опытом и квалификацией уже помогли тысячам довольных Клиентов</p>
            </div>
            <div className='flex flex-col bg-[#f2f4f7] p-4 rounded-2xl gap-y-5'>
              <p className='text-black text-[2em] font-evolventaBold w-[90%]'>3 000+ сотрудников в 400 офисах по миру</p>
              <p className='text-[#555555] text-[1em]'>Работаем по всем городам России и странам СНГ</p>
            </div>
            <div className='flex flex-col bg-[#f2f4f7] p-4 rounded-2xl gap-y-5'>
              <p className='text-black text-[2em] font-evolventaBold w-[90%]'>Узнайте больше о "Услуги экспертов"</p>
              <p className='text-[#555555] text-[1em]'>Прочитайте отзывы о нас</p>
            </div>
            <div className='flex flex-col bg-[#f2f4f7] p-4 rounded-2xl gap-y-5'>
              <p className='text-black text-[2em] font-evolventaBold w-[90%]'>Индивидуальная работа</p>
              <p className='text-[#555555] text-[1em]'>Консультируем по любым вопросам и сопровождаем на всех этапах сделки. Работаем по лицензии вместе с договором</p>
            </div>
            <div className='flex flex-col bg-[#f2f4f7] p-4 rounded-2xl gap-y-5'>
              <p className='text-black text-[2em] font-evolventaBold w-[90%]'>Премиальный сервис</p>
              <p className='text-[#555555] text-[1em]'>Встречаем лично в аэропорту на люксовых автомобилях. Организовываем просмотры и помогаем с оформлением</p>
            </div>
            <div className='flex flex-col bg-[#f2f4f7] p-4 rounded-2xl gap-y-5'>
              <p className='text-black text-[2em] font-evolventaBold w-[90%]'>Оценка на основании отзывов с Яндекса</p>
              <p className='text-[#555555] text-[1em]'>234 отзывов · 3 165 оценок</p>
            </div>
          </div>
        </section>

        <section className='md:px-60 text-black py-10 gap-20   flex flex-col relative px-5 z-30  w-full overflow-y-hidden'>
          <h1 className='text-black font-evolventaBold text-[2em]'>Наша команда</h1>
          <Items2 />
          


        </section>



      <section 
          ref={ref}
          className="relative grid grid-cols-2 py-20 bg-white text-center gap-y-14 px-6 text-black z-30"
        >
          <div>
            <h2 className="font-evolventaBold text-[24px]">
              {inView ? <CountUp end={600000} duration={2} separator=" " /> : 0}+
            </h2>
            <p className="mt-2">Нам доверяют решение своих вопросов</p>
          </div>
          <div>
            <h2 className="font-evolventaBold text-[24px]">
              {inView ? <CountUp end={99} duration={2} /> : 0}%
            </h2>
            <p className="mt-2"> Успешно решённых вопросов</p>
          </div>
          <div>
            <h2 className="font-evolventaBold text-[24px]">
              {inView ? <CountUp end={250000} duration={2} separator=" " /> : 0}+
            </h2>
            <p className="mt-2">Клиентов получили юридическую помощь</p>
          </div>
          <div>
            <h2 className="font-evolventaBold text-[24px]">
              {inView ? <CountUp end={10} duration={2} separator=" " /> : 0} лет
            </h2>
            <p className="mt-2">Средний стаж специалиста</p>
          </div>
        </section>
        

       

        <section className='relative flex items-center py-20 bg-white text-center  px-6 text-black z-30'>
        <YandexReviewsIframe />
        </section>

     


    
  {/* <section className=" min-h-screen py-16 flex flex-row"> 
    <div className="flip-card">
      <div className="flip-card-inner">
        <div className="flip-card-front">
          куку
        </div>
        <div className="flip-card-back">
          куку2
        </div>
      </div>
    </div>
    
    
  </section> */}
  

</div>
  );
};

export default FrontPage;