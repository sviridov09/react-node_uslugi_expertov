import { useEffect, useRef, useState } from 'react';
import Swiper from '@/components/ModalSwiper'
// import nat from '@/assets/images/w.jpg'

interface WorkerItem {
  top: string;
  bottom: string;
}

const workerItems: WorkerItem[] = [
  { top: 'Соломатина Наталья Сергеевна', 
    bottom:  `Специалист по проведению операций с недвижимостью любой сложности. 
         Помощь в приобретении и продаже недвижимости, строящегося жилья. 
         Консультации и сопровождение клиента на всех этапах сделки. 
         Оформление ипотеки на самых выгодных условиях, сделки с мат. капиталом, страхование.`},
  { top: 'Филипова Светлана Владимировна', 
    bottom: `Специалист по проведению всех операций с недвижимостью.
            Стаж работы 14 лет. Проведение сделок купли-продажи любой сложности.
            Помощь в приобретении и продаже коммерческой недвижимости. 
            Индивидуальный подход к каждому` },
  { top: 'Силкина Наталия Васильевна',
     bottom: `Стаж работы в сфере недвижимости 15 лет, образование -высшее, 
              помощь в проведении всех операций с недвижимостью любой сложности, 
              коммуникабельна, ответственна ,индивидуальный подход к каждому клиенту.` },
  { top: 'Акимова Ольга Васильевна',
     bottom: `Опыт работы в сфере недвижимости с 2001 г. Сопровождение сделок купли и продажи любой сложности.
               Проверка пакета документов. Аренда и найм коммерческой и жилой недвижимости. 
               Подбор жилья в новостройках и сопровождение ипотечных сделок` },
  { top: 'Балашова Ирина Игоревна',
     bottom: `Юридическое образование. Стаж работы в сфере недвижимости 14 лет. 
              Помощь в проведении всех операций с недвижимостью любой сложности, 
              индивидуальный подход к клиенту, бесплатные консультации.`},
  { top: 'Фунтикова Анна',
     bottom: `Консультирование по правовым вопросам, изучение спроса и предложения на рынке
              недвижимости, предоставление информации о строящихся и реализуемых объектах, размещение
               рекламы в СМИ, анализ эффективности подачи рекламной информации, консультирование клиентов 
               по ипотечным и кредитным программам, подбор объектов, участие в переговорах` },
  { top: 'Новикова Валентина Николаевна',
     bottom: `Работа в сфере недвижимости с 2000 г. Специалист высокого уровня по 
              проведению всех операций с недвижимостью: подбор объектов, проверка документов,
               участие в переговорах. Оформление загородной недвижимости, сопровождение сделок 
               по Рязани и Рязанской области, сделок по Москве, Московской области и другим городам России`},
  { top: 'Пушкарёва Оксана Юрьевна',
     bottom: `Заместитель директора.Координатор деятельности организации и её взаимодействия 
              с клиентами и партнёрами, эксперт по документальному оформлению перехода прав собственности 
              на недвижимость, делопроизводитель` },
  { top: 'Попов Дмитрий Валерьевич', 
    bottom: `Директор. Образование: высшее экономическое, высшее юридическое, диплом и 
              аттестация в области оценки недвижимости. Опыт работы в сфере недвижимости с 2000 года.` },
 



];
const FlipCardItem: React.FC<{ worker: WorkerItem }> = ({ worker }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);
  const [isSwiperModalOpen, setIsSwiperModalOpen] = useState(false);

  useEffect(() => {
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    if (!isMobile) {
      setFlipped(false);
      return;
    }

    const handleScroll = () => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const isInCenter = rect.top < windowHeight * 0.57 && rect.bottom > windowHeight * 0.51;
      setTimeout(() => setFlipped(isInCenter), 700);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
    <div ref={cardRef} className={`flip-card pointer-events-none md:pointer-events-auto ${flipped ? 'cubic glass bg-[#9292927e]' : ''}`}>
      <div className="flip-card-inner relative">
        <div className="flip-card-front glass h-[350px] justify-center items-center flex flex-col px-5">
          <div className="flex font-evolventaBold text-[25px]">{worker.top}</div>
        </div>
        <div className="flip-card-back overflow-y-auto items-center flex justify-center absolute top-0">
          <div className="rotateY-180-mobile flex justify-center items-center relative flex-col gap-y-4 px-4 py-4">
            <div className="flex-grow">{worker.bottom}</div>
            <button 
              onClick={() => setIsSwiperModalOpen(true)}
            className="z-50 relative border w-2/3 pointer-events-auto md:w-1/5 py-3 hover:bg-[#c27e4273] bg-[#99623227] active:bg-[#9696964d] active:scale-105 transition duration-500 glass">
              Связаться
            </button>
          </div>
        </div>
      </div>
    </div>
    <Swiper
        isOpen={isSwiperModalOpen}
        onClose={() => setIsSwiperModalOpen(false)}
        source="с главной страницы"
        pageTitle={`Заявка  для ${worker.top}`}
      />
    </>
  );
};

const FlipCard: React.FC = () => {
  return (
    <>
      {workerItems.map((worker, index) => (
        <FlipCardItem key={index} worker={worker} />
      ))}
    </>
  );
};

export default FlipCard;
